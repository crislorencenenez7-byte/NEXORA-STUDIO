#include "nexora/LuauRuntime.hpp"

#include <iostream>
#include <string>

using namespace nexora;

int main() {
    scene::DataModel model;
    std::string last;
    scripting::LuauRuntime runtime(scripting::ScriptContext::Server, model,
        [&](std::string_view message) { last = message; });

    if (!runtime.loadNexoraServices("return {}")) return 1;

    int failures = 0;
    auto expect = [&](const char* label, const char* source, bool shouldRun) {
        if (runtime.execute(source, label) != shouldRun) {
            std::cerr << "FAIL: " << label << ": " << last << '\n';
            ++failures;
        }
    };

    expect("define global", "score = 1; score += 1; assert(score == 2)", true);
    expect("globals are per script", "assert(score == nil)", true);
    expect("builtins stay read-only", "string.len = nil", false);
    expect("metatable locked", "getmetatable(workspace).__index = nil", false);
    expect("destroyed stays readable",
        "local p = Instance.new('Part'); p:Destroy(); assert(p.Name == 'Part')", true);

    // Keep a handle alive across a reload.
    expect("make part", "local p = Instance.new('Part'); p.Name = 'Kept'; p.Parent = workspace", true);
    auto* part = model.findFirstChild(model.workspace(), "Kept");
    if (!part) return 1;

    // A connected listener runs while the script is still holding its handle.
    const auto listener = model.subscribe([&](const scene::ChangeEvent& event) {
        if (event.kind == scene::ChangeKind::AttributeChanged && event.member == "reload") {
            std::string error;
            if (!model.deserialize(model.serialize(), &error)) ++failures;
        }
    });
    expect("stale handle errors",
        "local p = workspace:FindFirstChild('Kept'); workspace:SetAttribute('reload', true); print(p.Name)", false);
    if (last.find("stale") == std::string::npos) { std::cerr << "FAIL: wrong error: " << last << '\n'; ++failures; }
    model.unsubscribe(listener);

    expect("services survive reload", "assert(workspace.Name == 'Workspace')", true);
    expect("new handles work", "assert(workspace:FindFirstChild('Kept').Name == 'Kept')", true);

    if (failures) return 1;
    std::cout << "PASS: Luau safety smoke.\n";
    return 0;
}
