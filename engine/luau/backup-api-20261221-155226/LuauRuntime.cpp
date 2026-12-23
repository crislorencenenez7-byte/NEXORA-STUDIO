#include "nexora/LuauRuntime.hpp"

#include <cstdlib>
#include <string>

#include <lua.h>
#include <lualib.h>
#include <luacode.h>

namespace nexora::scripting {
namespace {
void* luauAllocator(void*, void* pointer, size_t, size_t newSize) {
    if (newSize == 0) {
        std::free(pointer);
        return nullptr;
    }
    return std::realloc(pointer, newSize);
}

const char* contextName(ScriptContext context) {
    switch (context) {
        case ScriptContext::Server: return "Server";
        case ScriptContext::Client: return "Client";
        case ScriptContext::Module: return "Module";
    }
    return "Unknown";
}
} // namespace

LuauRuntime::LuauRuntime(ScriptContext context, Output output)
    : context_(context), output_(std::move(output)) {
    state_ = lua_newstate(luauAllocator, nullptr);
    if (!state_) {
        write("[NEXORA Luau] Failed to create VM.");
        return;
    }

    luaL_openlibs(state_);
    lua_pushlightuserdata(state_, this);
    lua_pushcclosure(state_, &LuauRuntime::printThunk, "print", 1);
    lua_setglobal(state_, "print");

    // Isolate each script context and protect the built-in environment.
    luaL_sandbox(state_);
    write(std::string("[NEXORA Luau] ") + contextName(context_) + " VM ready.");
}

LuauRuntime::~LuauRuntime() {
    if (state_) lua_close(state_);
}

void LuauRuntime::write(std::string_view message) const {
    if (output_) output_(message);
}

int LuauRuntime::printThunk(lua_State* state) {
    auto* runtime = static_cast<LuauRuntime*>(lua_touserdata(state, lua_upvalueindex(1)));
    if (!runtime) return 0;

    std::string line;
    const int count = lua_gettop(state);
    for (int i = 1; i <= count; ++i) {
        if (i > 1) line += '\t';
        size_t length = 0;
        const char* value = luaL_tolstring(state, i, &length);
        if (value) line.append(value, length);
        lua_pop(state, 1);
    }
    runtime->write(line);
    return 0;
}

bool LuauRuntime::execute(std::string_view source, std::string_view chunkName) {
    if (!state_) return false;

    size_t bytecodeSize = 0;
    char* bytecode = luau_compile(source.data(), source.size(), nullptr, &bytecodeSize);
    if (!bytecode) {
        write("[NEXORA Luau] Compilation failed: no bytecode produced.");
        return false;
    }

    const std::string name(chunkName);
    const int loadStatus = luau_load(state_, name.c_str(), bytecode, bytecodeSize, 0);
    std::free(bytecode);
    if (loadStatus != 0) {
        const char* error = lua_tostring(state_, -1);
        write(error ? error : "[NEXORA Luau] Bytecode load failed.");
        lua_pop(state_, 1);
        return false;
    }

    const int callStatus = lua_pcall(state_, 0, 0, 0);
    if (callStatus != 0) {
        const char* error = lua_tostring(state_, -1);
        write(error ? error : "[NEXORA Luau] Runtime error.");
        lua_pop(state_, 1);
        return false;
    }
    return true;
}

} // namespace nexora::scripting
