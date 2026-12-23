#pragma once

#include <string>
#include <string_view>

namespace nexora::scripting {

struct RunResult {
    bool ok = false;
    std::string output; // newline separated print() and error lines
};

// Runs one script against a fresh DataModel, with time, memory and output limits.
RunResult runScript(std::string_view source);

} // namespace nexora::scripting
