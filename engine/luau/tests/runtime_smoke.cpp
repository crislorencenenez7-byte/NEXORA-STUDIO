#include "nexora/LuauRuntime.hpp"

#include <iostream>
#include <fstream>
#include <iterator>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> output;
    nexora::scene::Scene sharedScene;

    nexora::scripting::LuauRuntime server(
        nexora::scripting::ScriptContext::Server,
        sharedScene,
        [&](std::string_view message) {
            output.emplace_back(message);
            std::cout << "[SERVER] " << message << '\n';
        }
    );

    std::ifstream servicesFile(NEXORA_SERVICES_PATH);
    if (!servicesFile) {
        std::cerr << "FAIL: Cannot open NexoraServices.lua.\\n";
        return 1;
    }

    const std::string servicesSource(
        (std::istreambuf_iterator<char>(servicesFile)),
        std::istreambuf_iterator<char>()
    );

    if (!server.loadNexoraServices(servicesSource)) {
        std::cerr << "FAIL: Services bootstrap failed.\\n";
        return 1;
    }

    if (!server.servicesLoaded()) {
        std::cerr << "FAIL: Services loaded flag is false.\\n";
        return 1;
    }

    std::cout << "PASS: NexoraServices bootstrap.\\n";


    // Run the actual NEXORA Luau Feature Pack 1-8 test.
    std::ifstream featureFile(NEXORA_FEATURE_SMOKE_PATH);
    if (!featureFile) {
        std::cerr << "FAIL: Cannot open feature_smoke.lua.\n";
        return 1;
    }

    const std::string featureSource(
        (std::istreambuf_iterator<char>(featureFile)),
        std::istreambuf_iterator<char>()
    );

    if (!server.execute(featureSource, "NEXORA_Feature_Pack_1_8")) {
        std::cerr << "FAIL: Feature Pack 1-8 test failed.\n";
        return 1;
    }

    std::cout << "PASS: NEXORA Feature Pack 1-8.\n";

    const char* script = R"(
local Workspace = game:GetService("Workspace")

local folder = Instance.new("Folder")
folder.Name = "Buildings"
folder.Parent = Workspace

local house = Instance.new("Model")
house.Name = "House"
house.Parent = folder

local block = Instance.new("Part")
block.Name = "TrainingBlock"
block.Position = Vector3.new(0, 5, 0)
block.Size = Vector3.new(4, 1, 4)
block.Rotation = Vector3.new(0, 45, 0)
block.Anchored = true
block.CanCollide = false
block.Transparency = 0.25
block.Material = "Neon"
block.Parent = house

assert(block.Position.Y == 5)
assert(block.Size.X == 4)
assert(block.Rotation.Y == 45)
assert(block.Anchored == true)
assert(block.CanCollide == false)
assert(block.Transparency == 0.25)
assert(block.Material == "Neon")

assert(block:IsA("Part"))
assert(block:IsA("BasePart"))
assert(block:IsA("Instance"))
assert(not block:IsA("Folder"))
assert(folder:IsA("Instance"))
assert(not folder:IsA("BasePart"))

local materialOK = pcall(function()
    block.Material = "UnknownMaterial"
end)
assert(not materialOK)

local collisionOK = pcall(function()
    block.CanCollide = "yes"
end)
assert(not collisionOK)

local transparencyOK = pcall(function()
    block.Transparency = 2
end)
assert(not transparencyOK)

block.Parent = folder
assert(house.ChildCount == 0)
assert(folder.ChildCount == 2)
assert(block.Parent == folder)

local cycleOK = pcall(function()
    folder.Parent = block
end)
assert(not cycleOK)

print("BasePart and physics test passed")
print("Material:", block.Material)
print("CanCollide:", block.CanCollide)
print("IsA BasePart:", block:IsA("BasePart"))
print("Validation:", not materialOK and not collisionOK and not transparencyOK)
print("Hierarchy:", Workspace.ChildCount, folder.ChildCount, house.ChildCount)
)";

    if (!server.execute(script, "NEXORA_BasePart_Test")) {
        std::cerr << "FAIL: NEXORA BasePart test failed.\n";
        return 1;
    }


    // Verify canonical service identity and Instance APIs are backed by the same DataModel.
    const char* dataModelScript = R"LUASRC(
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local ServerStorage = game:GetService("ServerStorage")
local ServerScriptService = game:GetService("ServerScriptService")
assert(ReplicatedStorage == game:GetService("ReplicatedStorage"))
assert(ServerStorage.Name == "ServerStorage")
assert(ServerScriptService.ClassName == "ServerScriptService")

local shared = Instance.new("ModuleScript")
shared.Name = "SharedModule"
shared.Source = "return { Value = 42 }"
shared:SetAttribute("Build", 12)
shared:SetAttribute("Enabled", true)
shared:AddTag("SharedCode")
shared.Parent = ReplicatedStorage

assert(shared:IsA("Instance"))
assert(shared:IsA("LuaSourceContainer"))
assert(not shared:IsA("BaseScript"))
assert(shared.Source == "return { Value = 42 }")
assert(shared:GetAttribute("Build") == 12)
assert(shared:GetAttribute("Enabled") == true)
assert(shared:HasTag("SharedCode"))
assert(shared:GetTags()[1] == "SharedCode")
assert(shared:GetFullName() == "Game.ReplicatedStorage.SharedModule")
assert(ReplicatedStorage:FindFirstChild("SharedModule", true) == shared)
assert(#ReplicatedStorage:GetDescendants() == 1)

local serverScript = Instance.new("Script")
serverScript.Name = "Bootstrap"
serverScript.Source = "print('boot')"
serverScript.RunContext = "Server"
serverScript.Parent = ServerScriptService
assert(serverScript.RunContext == "Server")
assert(serverScript:IsA("BaseScript"))
serverScript:Destroy()
assert(ServerScriptService:FindFirstChild("Bootstrap") == nil)
shared:SetAttribute("Enabled", nil)
assert(shared:GetAttribute("Enabled") == nil)
print("DataModel services, scripts, attributes and tags passed")
)LUASRC";

    if (!server.execute(dataModelScript, "NEXORA_DataModel_API_Test")) {
        std::cerr << "FAIL: DataModel service and Instance API test failed.\n";
        return 1;
    }
    std::cout << "PASS: Canonical services and Luau Instance API.\n";

    // Verify that Luau modified the externally owned DataModel.
    auto* workspace = sharedScene.workspace();

    if (!workspace || workspace->children.size() != 1) {
        std::cerr << "FAIL: Shared Scene workspace mismatch.\n";
        return 1;
    }

    auto* folder = workspace->children.front();

    if (!folder || folder->name != "Buildings" ||
        folder->children.size() != 2) {
        std::cerr << "FAIL: Shared Scene hierarchy mismatch.\n";
        return 1;
    }

    bool foundHouse = false;
    bool foundBlock = false;

    for (auto* child : folder->children) {
        if (!child) continue;

        if (child->name == "House" &&
            child->className == "Model" &&
            child->children.empty()) {
            foundHouse = true;
        }

        if (child->name == "TrainingBlock" &&
            child->className == "Part" &&
            child->parent == folder &&
            child->position.y == 5.0 &&
            child->material == "Neon" &&
            child->anchored &&
            !child->canCollide) {
            foundBlock = true;
        }
    }

    if (!foundHouse || !foundBlock) {
        std::cerr << "FAIL: Shared Scene object properties mismatch.\n";
        return 1;
    }

    std::cout << "PASS: External shared Scene synchronization test.\n";

    std::cout << "PASS: NEXORA BasePart and physics tests.\n";
    return 0;
}
