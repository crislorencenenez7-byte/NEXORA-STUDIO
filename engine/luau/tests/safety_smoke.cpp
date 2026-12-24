#include "nexora/LuauRuntime.hpp"
#include "nexora/ScriptRunner.hpp"
#include "nexora/EditorSession.hpp"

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

    runtime.setTimeLimit(std::chrono::milliseconds(100));
    expect("endless loop stops", "while true do end", false);
    expect("pcall cannot swallow the limit", "while true do pcall(function() while true do end end) end", false);
    runtime.setMemoryLimit(16 * 1024 * 1024);
    expect("memory is capped", "local t = {} for i = 1, 1e7 do t[i] = string.rep('x', 1000) .. i end", false);
    expect("runtime recovers", "assert(1 + 1 == 2)", true);

    const auto hello = scripting::runScript("print('hi') local p = Instance.new('Part')");
    if (!hello.ok || hello.output != "hi\n") { std::cerr << "FAIL: runner output: " << hello.output; ++failures; }
    const auto broken = scripting::runScript("error('boom')");
    if (broken.ok || broken.output.find("Script:1: boom") == std::string::npos) { std::cerr << "FAIL: runner error: " << broken.output; ++failures; }

    scripting::EditorSession session;
    auto record = [](const std::string& id, const std::string& parent, const std::string& name) {
        std::string out = id;
        for (const std::string& field : {parent, name, std::string("Ball"), std::string("#ff0000")}) out += '\x1f' + field;
        for (int i = 0; i < 9; ++i) out += std::string("\x1f") + "2";
        out += std::string("\x1f") + "Part";
        return out + '\x1e';
    };
    auto check = [&](bool condition, const char* label) {
        if (!condition) { std::cerr << "FAIL: " << label << '\n'; ++failures; }
    };
    const std::string both = record("a", "workspace", "Tower") + record("b", "a", "Roof");
    session.sync(both);
    check(session.model().findById("b")->parent->id == "a", "session hierarchy");
    session.sync(record("b", "workspace", "Roof"));
    check(!session.model().findById("a") && session.model().findById("b"), "session delete");
    session.sync(both);
    check(session.model().findById("a") && session.model().findById("b")->parent->id == "a", "undo restores a deleted ID");
    const auto ran = session.run("local p = workspace:FindFirstChild('Tower') p.Color = '#00ff00' "
                                 "local n = Instance.new('Part') n.Name = 'Made' n.Parent = workspace print(p.Shape)");
    check(ran.find("\"ok\":true") != std::string::npos && ran.find("Made") != std::string::npos
        && ran.find("#00ff00") != std::string::npos, "script edits the editor world");
    scene::DataModel reloaded;
    std::string loadError;
    check(reloaded.deserialize(session.model().serialize(), &loadError)
        && reloaded.findById("a")->color == "#00ff00" && reloaded.findById("a")->shape == "Ball", "appearance survives save");
    session.run("for i = 1, 2100 do Instance.new('Part').Parent = workspace end");
    check(session.model().getDescendants(session.model().workspace()).size() < 10, "part limit rolls back");

    const std::string edited = session.model().serialize();
    check(session.play("start").find("HumanoidRootPart") != std::string::npos, "play starts with a character");
    check(session.play("step\x1f" "0.05\x1f" "1\x1f" "0\x1f" "0").find("\"ok\":true") != std::string::npos, "play steps");
    session.play("stop");
    check(session.model().serialize() == edited, "stop leaves the edit world unchanged");

    if (failures) return 1;
    std::cout << "PASS: Luau safety smoke.\n";
    return 0;
}
