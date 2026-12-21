#include "nexora/LuauRuntime.hpp"

#include <cstdlib>
#include <memory>
#include <string>
#include <utility>
#include <vector>

#include <lua.h>
#include <lualib.h>
#include <luacode.h>

namespace nexora::scripting {

using nexora::scene::SceneObject;
using nexora::scene::Vector3Value;


namespace {
constexpr const char* OBJECT_METATABLE = "NEXORA.SceneObject";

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

SceneObject* checkObject(lua_State* state, int index) {
    auto** pointer = static_cast<SceneObject**>(
        luaL_checkudata(state, index, OBJECT_METATABLE)
    );
    return pointer ? *pointer : nullptr;
}

void pushVector3(lua_State* state, const Vector3Value& value) {
    lua_newtable(state);

    lua_pushnumber(state, value.x);
    lua_setfield(state, -2, "X");

    lua_pushnumber(state, value.y);
    lua_setfield(state, -2, "Y");

    lua_pushnumber(state, value.z);
    lua_setfield(state, -2, "Z");
}

Vector3Value checkVector3(lua_State* state, int index) {
    luaL_checktype(state, index, LUA_TTABLE);

    Vector3Value value;

    lua_getfield(state, index, "X");
    value.x = luaL_checknumber(state, -1);
    lua_pop(state, 1);

    lua_getfield(state, index, "Y");
    value.y = luaL_checknumber(state, -1);
    lua_pop(state, 1);

    lua_getfield(state, index, "Z");
    value.z = luaL_checknumber(state, -1);
    lua_pop(state, 1);

    return value;
}

int vector3NewThunk(lua_State* state) {
    Vector3Value value;
    value.x = luaL_checknumber(state, 1);
    value.y = luaL_checknumber(state, 2);
    value.z = luaL_checknumber(state, 3);

    pushVector3(state, value);
    return 1;
}

void pushObject(lua_State* state, SceneObject* object) {
    auto** pointer = static_cast<SceneObject**>(
        lua_newuserdata(state, sizeof(SceneObject*))
    );
    *pointer = object;
    luaL_getmetatable(state, OBJECT_METATABLE);
    lua_setmetatable(state, -2);
}


} // namespace

LuauRuntime::LuauRuntime(
    ScriptContext context,
    nexora::scene::Scene& scene,
    Output output
)
    : context_(context),
      output_(std::move(output)),
      scene_(scene) {

    state_ = lua_newstate(luauAllocator, nullptr);
    if (!state_) {
        write("[NEXORA Luau] Failed to create VM.");
        return;
    }

    luaL_openlibs(state_);

    lua_pushlightuserdata(state_, this);
    lua_pushcclosure(state_, &LuauRuntime::printThunk, "print", 1);
    lua_setglobal(state_, "print");

    registerEngineApi();

    // Services must initialize before the global environment is frozen.
    write(std::string("[NEXORA Luau] ") + contextName(context_) +
          " VM ready. Awaiting services bootstrap.");
}

LuauRuntime::~LuauRuntime() {
    if (state_) lua_close(state_);
}

void LuauRuntime::write(std::string_view message) const {
    if (output_) output_(message);
}

int LuauRuntime::printThunk(lua_State* state) {
    auto* runtime = static_cast<LuauRuntime*>(
        lua_touserdata(state, lua_upvalueindex(1))
    );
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

void LuauRuntime::registerEngineApi() {
    // SceneObject metatable.
    luaL_newmetatable(state_, OBJECT_METATABLE);

    lua_pushcfunction(state_, &LuauRuntime::objectIndexThunk, "__index");
    lua_setfield(state_, -2, "__index");

    lua_pushcfunction(state_, &LuauRuntime::objectNewIndexThunk, "__newindex");
    lua_setfield(state_, -2, "__newindex");

    lua_pushcfunction(state_, &LuauRuntime::objectEqualThunk, "__eq");
    lua_setfield(state_, -2, "__eq");

    lua_pushstring(state_, "NEXORA SceneObject");
    lua_setfield(state_, -2, "__name");

    lua_pop(state_, 1);

    // Vector3.new(x, y, z).
    lua_newtable(state_);
    lua_pushcfunction(state_, &vector3NewThunk, "Vector3.new");
    lua_setfield(state_, -2, "new");
    lua_setglobal(state_, "Vector3");

    // workspace global.
    pushObject(state_, scene_.workspace());
    lua_setglobal(state_, "workspace");

    // Instance.new(className).
    lua_newtable(state_);
    lua_pushlightuserdata(state_, this);
    lua_pushcclosure(state_, &LuauRuntime::instanceNewThunk, "Instance.new", 1);
    lua_setfield(state_, -2, "new");
    lua_setglobal(state_, "Instance");

    // game:GetService(serviceName).
    lua_newtable(state_);
    lua_pushlightuserdata(state_, this);
    lua_pushcclosure(state_, &LuauRuntime::getServiceThunk, "game.GetService", 1);
    lua_setfield(state_, -2, "GetService");
    lua_setglobal(state_, "game");
}

int LuauRuntime::instanceNewThunk(lua_State* state) {
    auto* runtime = static_cast<LuauRuntime*>(
        lua_touserdata(state, lua_upvalueindex(1))
    );
    if (!runtime) return 0;

    const char* className = luaL_checkstring(state, 1);
    if (std::string(className) != "Part" &&
        std::string(className) != "Folder" &&
        std::string(className) != "Model") {
        luaL_error(state, "NEXORA: unsupported Instance class '%s'", className);
        return 0;
    }

    SceneObject* raw = runtime->scene_.createObject(className);
    if (!raw) {
        luaL_error(state, "NEXORA: failed to create object");
        return 0;
    }

    pushObject(state, raw);
    runtime->write(std::string("[NEXORA] Created ") + className);
    return 1;
}

int LuauRuntime::getServiceThunk(lua_State* state) {
    auto* runtime = static_cast<LuauRuntime*>(
        lua_touserdata(state, lua_upvalueindex(1))
    );
    if (!runtime) return 0;

    const char* serviceName = luaL_checkstring(state, 2);

    if (std::string(serviceName) == "Workspace") {
        pushObject(state, runtime->scene_.workspace());
        return 1;
    }

    if (std::string(serviceName) == "ServerStorage" ||
        std::string(serviceName) == "ReplicatedStorage" ||
        std::string(serviceName) == "Players") {
        luaL_error(
            state,
            "NEXORA: service '%s' is not implemented yet",
            serviceName
        );
        return 0;
    }

    luaL_error(state, "NEXORA: unknown service '%s'", serviceName);
    return 0;
}


int LuauRuntime::objectIndexThunk(lua_State* state) {
    SceneObject* object = checkObject(state, 1);
    const char* key = luaL_checkstring(state, 2);
    if (!object) return 0;

    const std::string property(key);

    if (property == "Name") {
        lua_pushlstring(state, object->name.data(), object->name.size());
        return 1;
    }
    if (property == "ClassName") {
        lua_pushlstring(state, object->className.data(), object->className.size());
        return 1;
    }
    if (property == "Position") {
        pushVector3(state, object->position);
        return 1;
    }
    if (property == "Size") {
        pushVector3(state, object->size);
        return 1;
    }
    if (property == "Rotation") {
        pushVector3(state, object->rotation);
        return 1;
    }
    if (property == "Anchored") {
        lua_pushboolean(state, object->anchored);
        return 1;
    }
    if (property == "CanCollide") {
        lua_pushboolean(state, object->canCollide);
        return 1;
    }
    if (property == "Material") {
        lua_pushlstring(state, object->material.data(), object->material.size());
        return 1;
    }
    if (property == "Transparency") {
        lua_pushnumber(state, object->transparency);
        return 1;
    }
    if (property == "Parent") {
        if (object->parent)
            pushObject(state, object->parent);
        else
            lua_pushnil(state);
        return 1;
    }

    // Scene hierarchy API.
    if (property == "ChildCount") {
        lua_pushinteger(
            state,
            static_cast<int>(object->children.size())
        );
        return 1;
    }
    if (property == "AddChild") {
        lua_pushcfunction(
            state,
            &LuauRuntime::objectAddChildThunk,
            "AddChild"
        );
        return 1;
    }
    if (property == "GetChildren") {
        lua_pushcfunction(
            state,
            &LuauRuntime::objectGetChildrenThunk,
            "GetChildren"
        );
        return 1;
    }
    if (property == "FindFirstChild") {
        lua_pushcfunction(
            state,
            &LuauRuntime::objectFindFirstChildThunk,
            "FindFirstChild"
        );
        return 1;
    }
    if (property == "IsA") {
        lua_pushcfunction(
            state,
            &LuauRuntime::objectIsAThunk,
            "IsA"
        );
        return 1;
    }

    lua_pushnil(state);
    return 1;
}

int LuauRuntime::objectNewIndexThunk(lua_State* state) {
    SceneObject* object = checkObject(state, 1);
    const char* key = luaL_checkstring(state, 2);
    if (!object) return 0;

    const std::string property(key);

    if (property == "Name") {
        size_t length = 0;
        const char* value = luaL_checklstring(state, 3, &length);
        object->name.assign(value, length);
        return 0;
    }
    if (property == "Position") {
        object->position = checkVector3(state, 3);
        return 0;
    }
    if (property == "Size") {
        object->size = checkVector3(state, 3);
        return 0;
    }
    if (property == "Rotation") {
        object->rotation = checkVector3(state, 3);
        return 0;
    }
    if (property == "Anchored") {
        luaL_checktype(state, 3, LUA_TBOOLEAN);
        object->anchored = lua_toboolean(state, 3) != 0;
        return 0;
    }
    if (property == "CanCollide") {
        luaL_checktype(state, 3, LUA_TBOOLEAN);
        object->canCollide = lua_toboolean(state, 3) != 0;
        return 0;
    }
    if (property == "Material") {
        const char* value = luaL_checkstring(state, 3);
        const std::string material(value);

        if (material != "Plastic" &&
            material != "Wood" &&
            material != "Metal" &&
            material != "Grass" &&
            material != "Concrete" &&
            material != "Neon") {
            luaL_error(state, "NEXORA: unsupported Material '%s'", value);
            return 0;
        }

        object->material = material;
        return 0;
    }

    if (property == "Transparency") {
        double value = luaL_checknumber(state, 3);
        if (value < 0.0 || value > 1.0) {
            luaL_error(state, "NEXORA: Transparency must be between 0 and 1");
            return 0;
        }
        object->transparency = value;
        return 0;
    }
    if (property == "Parent") {
        SceneObject* parent = nullptr;
        if (!lua_isnil(state, 3))
            parent = checkObject(state, 3);

        if (!nexora::scene::Scene::setParent(object, parent)) {
            luaL_error(state, "NEXORA: invalid parent or hierarchy cycle");
            return 0;
        }
        return 0;
    }

    luaL_error(state, "NEXORA: property '%s' is read-only or unknown", key);
    return 0;
}

int LuauRuntime::objectAddChildThunk(lua_State* state) {
    SceneObject* parent = checkObject(state, 1);
    SceneObject* child = checkObject(state, 2);

    if (!parent || !child) return 0;

    if (!nexora::scene::Scene::setParent(child, parent)) {
        luaL_error(state, "NEXORA: invalid parent or hierarchy cycle");
        return 0;
    }
    return 0;
}

int LuauRuntime::objectGetChildrenThunk(lua_State* state) {
    SceneObject* parent = checkObject(state, 1);
    if (!parent) {
        lua_newtable(state);
        return 1;
    }

    lua_newtable(state);
    int index = 1;

    for (SceneObject* child : parent->children) {
        pushObject(state, child);
        lua_rawseti(state, -2, index++);
    }

    return 1;
}

int LuauRuntime::objectFindFirstChildThunk(lua_State* state) {
    SceneObject* parent = checkObject(state, 1);
    const char* name = luaL_checkstring(state, 2);

    if (!parent) {
        lua_pushnil(state);
        return 1;
    }

    for (SceneObject* child : parent->children) {
        if (child && child->name == name && !child->destroyed) {
            pushObject(state, child);
            return 1;
        }
    }

    lua_pushnil(state);
    return 1;
}

int LuauRuntime::objectEqualThunk(lua_State* state) {
    SceneObject* left = checkObject(state, 1);
    SceneObject* right = checkObject(state, 2);

    lua_pushboolean(state, left == right);
    return 1;
}

int LuauRuntime::objectIsAThunk(lua_State* state) {
    SceneObject* object = checkObject(state, 1);
    const char* className = luaL_checkstring(state, 2);

    if (!object) {
        lua_pushboolean(state, false);
        return 1;
    }

    const std::string requestedClass(className);

    const bool isBasePart = object->className == "Part";
    const bool isInstance =
        object->className == "Part" ||
        object->className == "Folder" ||
        object->className == "Model" ||
        object->className == "Workspace";

    const bool matches =
        object->className == requestedClass ||
        (requestedClass == "BasePart" && isBasePart) ||
        (requestedClass == "Instance" && isInstance);

    lua_pushboolean(state, matches);
    return 1;
}

bool LuauRuntime::loadNexoraServices(std::string_view source) {
    if (!state_) return false;

    if (servicesLoaded_) {
        write("[NEXORA Luau] Services already loaded.");
        return false;
    }

    size_t bytecodeSize = 0;
    char* bytecode = luau_compile(
        source.data(), source.size(), nullptr, &bytecodeSize
    );

    if (!bytecode) {
        write("[NEXORA Luau] Services compilation failed.");
        return false;
    }

    const int loadStatus = luau_load(
        state_, "@NexoraServices", bytecode, bytecodeSize, 0
    );
    std::free(bytecode);

    if (loadStatus != 0) {
        const char* error = lua_tostring(state_, -1);
        write(error ? error : "[NEXORA Luau] Services bytecode load failed.");
        lua_pop(state_, 1);
        return false;
    }

    const int callStatus = lua_pcall(state_, 0, 1, 0);

    if (callStatus != 0) {
        const char* error = lua_tostring(state_, -1);
        write(error ? error : "[NEXORA Luau] Services initialization failed.");
        lua_pop(state_, 1);
        return false;
    }

    // NexoraServices.lua returns the Nexora table.
    lua_pop(state_, 1);

    // Freeze globals and library tables only after successful initialization.
    luaL_sandbox(state_);

    servicesLoaded_ = true;
    write("[NEXORA Luau] Services initialized and sandbox enabled.");
    return true;
}

bool LuauRuntime::execute(std::string_view source,
                          std::string_view chunkName) {
    if (!state_) return false;

    if (!servicesLoaded_) {
        write("[NEXORA Luau] Cannot execute scripts before services bootstrap.");
        return false;
    }

    size_t bytecodeSize = 0;
    char* bytecode = luau_compile(
        source.data(), source.size(), nullptr, &bytecodeSize
    );

    if (!bytecode) {
        write("[NEXORA Luau] Compilation failed: no bytecode produced.");
        return false;
    }

    const std::string name(chunkName);
    const int loadStatus = luau_load(
        state_, name.c_str(), bytecode, bytecodeSize, 0
    );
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
