#include "nexora/ScriptRunner.hpp"
#include "nexora/LuauRuntime.hpp"

#include <exception>

namespace nexora::scripting {

RunResult runScript(std::string_view source) {
    nexora::scene::DataModel model;
    return runScript(model, source);
}

RunResult runScript(nexora::scene::DataModel& model, std::string_view source, nexora::scene::SceneObject* script) {
    constexpr int maxLines = 200;
    constexpr std::size_t maxLineBytes = 2000;

    RunResult result;
    try {
        bool capture = false;
        int lines = 0;
        LuauRuntime runtime(ScriptContext::Server, model, [&](std::string_view message) {
            // Engine log lines start with "[NEXORA"; only show the script's own output.
            if (!capture || message.rfind("[NEXORA] Created ", 0) == 0) return;
            if (++lines > maxLines) {
                if (lines == maxLines + 1) result.output += "(more output hidden)\n";
                return;
            }
            result.output += message.substr(0, maxLineBytes);
            result.output += '\n';
        });
        if (!runtime.loadNexoraServices("return {}")) {
            result.output = "The Luau runtime failed to start.\n";
            return result;
        }
        capture = true;
        result.ok = runtime.execute(source, "=Script", script);
    } catch (const std::exception& error) {
        result.ok = false;
        result.output += error.what();
        result.output += '\n';
    }
    return result;
}

} // namespace nexora::scripting
