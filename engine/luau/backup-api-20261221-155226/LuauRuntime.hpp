#pragma once

#include <functional>
#include <memory>
#include <string>
#include <string_view>

struct lua_State;

namespace nexora::scripting {

enum class ScriptContext { Server, Client, Module };

// One VM per execution context. Server and client VMs must never share globals.
class LuauRuntime {
public:
    using Output = std::function<void(std::string_view)>;

    explicit LuauRuntime(ScriptContext context, Output output = {});
    ~LuauRuntime();

    LuauRuntime(const LuauRuntime&) = delete;
    LuauRuntime& operator=(const LuauRuntime&) = delete;

    bool execute(std::string_view source, std::string_view chunkName = "NEXORA Script");
    ScriptContext context() const noexcept { return context_; }

private:
    static int printThunk(lua_State* state);
    void write(std::string_view message) const;

    lua_State* state_ = nullptr;
    ScriptContext context_;
    Output output_;
};

} // namespace nexora::scripting
