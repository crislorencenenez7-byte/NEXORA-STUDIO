#pragma once

#include <string>
#include <string_view>

#include "nexora/scene/Scene.hpp"

namespace nexora::scripting {

struct RunResult {
    bool ok = false;
    std::string output; // newline separated print() and error lines
};

// Runs one script against a fresh DataModel, with time, memory and output limits.
RunResult runScript(std::string_view source);

// Same, against a model the caller keeps.
RunResult runScript(nexora::scene::DataModel& model, std::string_view source, nexora::scene::SceneObject* script = nullptr);

} // namespace nexora::scripting
