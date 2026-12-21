-- Example server-side setup. Requires the native NEXORA Instance/Scene bridge.
local buildings = Instance.new("Folder")
buildings.Name = "Buildings"
buildings.Parent = workspace

local block = Instance.new("Part")
block.Name = "TrainingBlock"
block.Position = Vector3.new(0, 5, 0)
block.Anchored = true
block.CanCollide = true
block.Parent = buildings

local remote = Nexora.RemoteEvent.new("TrainingRemote")
remote.OnServerEvent:Connect(function(playerId, message)
    print("[SERVER]", playerId, message)
    remote:FireClient(playerId, "Server received: " .. tostring(message))
end)

Nexora.RegisterModule("BuildingConfig", function()
    return {BlockName="TrainingBlock", Height=5}
end)

print("Server systems ready:", Nexora.Require("BuildingConfig").BlockName)
