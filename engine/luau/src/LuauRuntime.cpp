#include "nexora/LuauRuntime.hpp"

#include <cstdint>
#include <cstdlib>
#include <cstring>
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
// Members of these change while a script runs, so Luau must not cache them at load time.
char* compile(std::string_view source, size_t* size) {
    static const char* changing[] = {"workspace", "game", "script", nullptr};
    lua_CompileOptions options{};
    options.optimizationLevel = 1;
    options.debugLevel = 1;
    options.mutableGlobals = changing;
    return luau_compile(source.data(), source.size(), &options, size);
}

constexpr const char* OBJECT_METATABLE = "NEXORA.SceneObject";

const char* contextName(ScriptContext context) {
    switch (context) {
        case ScriptContext::Server: return "Server";
        case ScriptContext::Client: return "Client";
        case ScriptContext::Module: return "Module";
    }
    return "Unknown";
}

// A script handle is the model generation followed by the Instance ID.
// It never holds a pointer, so reloading the model cannot leave it dangling.
nexora::scene::Scene& handleScene(lua_State* state) {
    luaL_getmetatable(state, OBJECT_METATABLE);
    lua_getfield(state, -1, "__scene");
    auto* scene = static_cast<nexora::scene::Scene*>(lua_touserdata(state, -1));
    lua_pop(state, 2);
    return *scene;
}

SceneObject* checkObject(lua_State* state, int index) {
    const auto* data = static_cast<const char*>(luaL_checkudata(state, index, OBJECT_METATABLE));
    std::uint64_t generation = 0;
    std::memcpy(&generation, data, sizeof(generation));
    const std::string_view id(data + sizeof(generation),
                              static_cast<size_t>(lua_objlen(state, index)) - sizeof(generation));

    auto& scene = handleScene(state);
    SceneObject* object = scene.findHandle(id);
    // The root and services are permanent; other handles expire on reload.
    const bool permanent = object && (object->isService || object == scene.root());
    if (!object || (!permanent && generation != scene.generation()))
        luaL_error(state, "NEXORA: Instance reference is stale (the DataModel was reloaded)");
    return object;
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

Vector3Value checkVector3(lua_State* state, int index);

void pushPropertyValue(lua_State* state, const nexora::scene::PropertyValue& value) {
    if (const auto* v = std::get_if<bool>(&value)) lua_pushboolean(state, *v);
    else if (const auto* v = std::get_if<std::int64_t>(&value)) lua_pushinteger(state, static_cast<int>(*v));
    else if (const auto* v = std::get_if<double>(&value)) lua_pushnumber(state, *v);
    else if (const auto* v = std::get_if<std::string>(&value)) lua_pushlstring(state, v->data(), v->size());
    else pushVector3(state, std::get<Vector3Value>(value));
}

bool readPropertyValue(lua_State* state, int index, nexora::scene::PropertyValue& value) {
    switch (lua_type(state, index)) {
        case LUA_TBOOLEAN:
            value = lua_toboolean(state, index) != 0;
            return true;
        case LUA_TNUMBER:
            value = static_cast<double>(lua_tonumber(state, index));
            return true;
        case LUA_TSTRING: {
            size_t length = 0;
            const char* text = lua_tolstring(state, index, &length);
            value = std::string(text, length);
            return true;
        }
        case LUA_TTABLE:
            value = checkVector3(state, index);
            return true;
        default:
            return false;
    }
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
    const std::uint64_t generation = handleScene(state).generation();
    auto* data = static_cast<char*>(
        lua_newuserdata(state, sizeof(generation) + object->id.size()));
    std::memcpy(data, &generation, sizeof(generation));
    std::memcpy(data + sizeof(generation), object->id.data(), object->id.size());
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

    state_ = lua_newstate(&LuauRuntime::allocate, &memory_);
    if (!state_) {
        write("[NEXORA Luau] Failed to create VM.");
        return;
    }

    lua_callbacks(state_)->userdata = this;
    lua_callbacks(state_)->interrupt = &LuauRuntime::interruptThunk;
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

void* LuauRuntime::allocate(void* userData, void* pointer, std::size_t oldSize, std::size_t newSize) {
    auto* memory = static_cast<Memory*>(userData);
    if (!pointer) oldSize = 0;
    if (newSize == 0) {
        std::free(pointer);
        memory->used -= oldSize;
        return nullptr;
    }
    if (newSize > oldSize && memory->used - oldSize + newSize > memory->limit) return nullptr;
    void* result = std::realloc(pointer, newSize);
    if (result) memory->used += newSize - oldSize;
    return result;
}

void LuauRuntime::interruptThunk(lua_State* state, int gc) {
    if (gc >= 0) return; // raising an error during garbage collection is not allowed
    auto* runtime = static_cast<LuauRuntime*>(lua_callbacks(state)->userdata);
    if (std::chrono::steady_clock::now() >= runtime->deadline_) {
        luaL_error(state, "NEXORA: script exceeded its time limit");
    }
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
    lua_pushlightuserdata(state_, this);
    lua_setfield(state_, -2, "__runtime");
    lua_pushlightuserdata(state_, &scene_);
    lua_setfield(state_, -2, "__scene");
    // Scripts must not read or rewrite the engine metatable.
    lua_pushstring(state_, "The metatable is locked");
    lua_setfield(state_, -2, "__metatable");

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
    lua_newtable(state_);
    lua_pushcfunction(state_, &LuauRuntime::gameIndexThunk, "game.__index");
    lua_setfield(state_, -2, "__index");
    lua_setmetatable(state_, -2);
    lua_setglobal(state_, "game");

    lua_newtable(state_);
    lua_pushcfunction(state_, &LuauRuntime::waitThunk, "task.wait");
    lua_setfield(state_, -2, "wait");
    lua_setglobal(state_, "task");
    lua_pushcfunction(state_, &LuauRuntime::waitThunk, "wait");
    lua_setglobal(state_, "wait");
    lua_pushcfunction(state_, &LuauRuntime::requireThunk, "require");
    lua_setglobal(state_, "require");
}

int LuauRuntime::instanceNewThunk(lua_State* state) {
    auto* runtime = static_cast<LuauRuntime*>(lua_touserdata(state, lua_upvalueindex(1)));
    if (!runtime) return 0;
    const char* className = luaL_checkstring(state, 1);
    if (runtime->scene_.instanceCount() >= 20000) { luaL_error(state, "NEXORA: too many Instances"); return 0; }
    SceneObject* raw = runtime->scene_.createInstance(className);
    if (!raw) {
        luaL_error(state, "NEXORA: unsupported Instance class '%s'", className);
        return 0;
    }
    pushObject(state, raw);
    runtime->write(std::string("[NEXORA] Created ") + className);
    return 1;
}

int LuauRuntime::getServiceThunk(lua_State* state) {
    auto* runtime = static_cast<LuauRuntime*>(lua_touserdata(state, lua_upvalueindex(1)));
    if (!runtime) return 0;
    const char* serviceName = luaL_checkstring(state, 2);
    SceneObject* service = runtime->scene_.getService(serviceName);
    if (!service) {
        luaL_error(state, "NEXORA: unknown or unavailable service '%s'", serviceName);
        return 0;
    }
    pushObject(state, service);
    return 1;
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
    if (property == "Color" || property == "Shape") {
        const std::string& value = property == "Color" ? object->color : object->shape;
        lua_pushlstring(state, value.data(), value.size());
        return 1;
    }
    if (object->className == "Humanoid" && (property == "WalkSpeed" || property == "JumpPower")) {
        const auto found = object->attributes.find(property);
        const auto* number = found == object->attributes.end() ? nullptr : std::get_if<double>(&found->second);
        if (number) lua_pushnumber(state, *number); else lua_pushnil(state);
        return 1;
    }
    if (property == "ClassName") {
        lua_pushlstring(state, object->className.data(), object->className.size());
        return 1;
    }
    if (property == "UniqueId") {
        lua_pushlstring(state, object->id.data(), object->id.size());
        return 1;
    }
    if (property == "Source" && (object->className == "Script" || object->className == "LocalScript" || object->className == "ModuleScript")) {
        lua_pushlstring(state, object->source.data(), object->source.size());
        return 1;
    }
    if (property == "RunContext" && object->className == "Script") {
        lua_pushlstring(state, object->runContext.data(), object->runContext.size());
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
    if (property == "IsA") { lua_pushcfunction(state, &LuauRuntime::objectIsAThunk, "IsA"); return 1; }
    if (property == "GetAttribute") { lua_pushcfunction(state, &LuauRuntime::objectGetAttributeThunk, "GetAttribute"); return 1; }
    if (property == "SetAttribute" || property == "AddTag" || property == "RemoveTag" || property == "HasTag" || property == "GetTags" || property == "GetAttributes" || property == "GetDescendants" || property == "GetFullName" || property == "Destroy") {
        lua_pushcfunction(state,
            property == "SetAttribute" ? &LuauRuntime::objectSetAttributeThunk :
            property == "AddTag" ? &LuauRuntime::objectAddTagThunk :
            property == "RemoveTag" ? &LuauRuntime::objectRemoveTagThunk :
            property == "HasTag" ? &LuauRuntime::objectHasTagThunk :
            property == "GetTags" ? &LuauRuntime::objectGetTagsThunk :
            property == "GetAttributes" ? &LuauRuntime::objectGetAttributesThunk :
            property == "GetDescendants" ? &LuauRuntime::objectGetDescendantsThunk :
            property == "GetFullName" ? &LuauRuntime::objectGetFullNameThunk :
            &LuauRuntime::objectDestroyThunk, property.c_str());
        return 1;
    }

    for (auto* child : object->children) {
        if (!child->destroyed && child->name == property) { pushObject(state, child); return 1; }
    }
    lua_pushnil(state);
    return 1;
}

int LuauRuntime::objectNewIndexThunk(lua_State* state) {
    SceneObject* object = checkObject(state, 1);
    const char* key = luaL_checkstring(state, 2);
    if (!object) return 0;
    luaL_getmetatable(state, OBJECT_METATABLE);
    lua_getfield(state, -1, "__runtime");
    auto* runtime = static_cast<LuauRuntime*>(lua_touserdata(state, -1));
    lua_pop(state, 2);
    if (!runtime) { luaL_error(state, "NEXORA: DataModel host is unavailable"); return 0; }

    const std::string property(key);

    if ((property == "Name" || property == "Source") && lua_isstring(state, 3)) {
        size_t length = 0;
        lua_tolstring(state, 3, &length);
        if (length > (property == "Name" ? 100u : 200000u)) { luaL_error(state, "NEXORA: %s is too long", key); return 0; }
    }
    if (property == "Name") {
        size_t length = 0;
        const char* value = luaL_checklstring(state, 3, &length);
        if (!runtime->scene_.setProperty(object, "Name", std::string(value, length))) {
            luaL_error(state, "NEXORA: invalid Name"); return 0;
        }
        return 0;
    }
    if (property == "Position") {
        if (!runtime->scene_.setProperty(object, "Position", checkVector3(state, 3))) { luaL_error(state, "NEXORA: invalid Position"); return 0; }
        return 0;
    }
    if (property == "Size") {
        if (!runtime->scene_.setProperty(object, "Size", checkVector3(state, 3))) { luaL_error(state, "NEXORA: invalid Size"); return 0; }
        return 0;
    }
    if (property == "Rotation") {
        if (!runtime->scene_.setProperty(object, "Rotation", checkVector3(state, 3))) { luaL_error(state, "NEXORA: invalid Rotation"); return 0; }
        return 0;
    }
    if (object->className == "Humanoid" && (property == "WalkSpeed" || property == "JumpPower")) {
        runtime->scene_.setAttribute(object, property, static_cast<double>(luaL_checknumber(state, 3)));
        return 0;
    }
    if (property == "Color" || property == "Shape") {
        if (!runtime->scene_.setProperty(object, property, std::string(luaL_checkstring(state, 3)))) { luaL_error(state, "NEXORA: invalid %s", key); return 0; }
        return 0;
    }
    if (property == "Anchored") {
        luaL_checktype(state, 3, LUA_TBOOLEAN);
        if (!runtime->scene_.setProperty(object, "Anchored", lua_toboolean(state, 3) != 0)) { luaL_error(state, "NEXORA: invalid Anchored"); return 0; }
        return 0;
    }
    if (property == "CanCollide") {
        luaL_checktype(state, 3, LUA_TBOOLEAN);
        if (!runtime->scene_.setProperty(object, "CanCollide", lua_toboolean(state, 3) != 0)) { luaL_error(state, "NEXORA: invalid CanCollide"); return 0; }
        return 0;
    }
    if (property == "Material") {
        const char* value = luaL_checkstring(state, 3);
        if (!runtime->scene_.setProperty(object, "Material", std::string(value)))
            luaL_error(state, "NEXORA: unsupported Material '%s'", value); return 0;
        return 0;
    }

    if (property == "Transparency") {
        double value = luaL_checknumber(state, 3);
        if (value < 0.0 || value > 1.0) {
            luaL_error(state, "NEXORA: Transparency must be between 0 and 1");
            return 0;
        }
        if (!runtime->scene_.setProperty(object, "Transparency", value)) { luaL_error(state, "NEXORA: invalid Transparency"); return 0; }
        return 0;
    }
    if (property == "Source") {
        size_t length = 0;
        const char* value = luaL_checklstring(state, 3, &length);
        if (!runtime->scene_.setProperty(object, "Source", std::string(value, length))) { luaL_error(state, "NEXORA: Source is only valid on script Instances"); return 0; }
        return 0;
    }
    if (property == "RunContext") {
        const char* value = luaL_checkstring(state, 3);
        if (!runtime->scene_.setProperty(object, "RunContext", std::string(value))) { luaL_error(state, "NEXORA: invalid RunContext"); return 0; }
        return 0;
    }
    if (property == "Parent") {
        SceneObject* parent = nullptr;
        if (!lua_isnil(state, 3)) parent = checkObject(state, 3);
        if (!runtime->scene_.setParentInstance(object, parent)) { luaL_error(state, "NEXORA: invalid parent or hierarchy cycle"); return 0; }
        return 0;
    }

    luaL_error(state, "NEXORA: property '%s' is read-only or unknown", key);
    return 0;
}

int LuauRuntime::objectAddChildThunk(lua_State* state) {
    SceneObject* parent = checkObject(state, 1);
    SceneObject* child = checkObject(state, 2);

    if (!parent || !child) return 0;
    luaL_getmetatable(state, OBJECT_METATABLE);
    lua_getfield(state, -1, "__runtime");
    auto* runtime = static_cast<LuauRuntime*>(lua_touserdata(state, -1));
    lua_pop(state, 2);
    if (!runtime || !runtime->scene_.setParentInstance(child, parent))
        luaL_error(state, "NEXORA: invalid parent or hierarchy cycle"); return 0;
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
    const bool recursive = lua_gettop(state) >= 3 && lua_toboolean(state, 3) != 0;
    luaL_getmetatable(state, OBJECT_METATABLE);
    lua_getfield(state, -1, "__runtime");
    auto* runtime = static_cast<LuauRuntime*>(lua_touserdata(state, -1));
    lua_pop(state, 2);
    SceneObject* found = (runtime && parent) ? runtime->scene_.findFirstChild(parent, name, recursive) : nullptr;
    if (found) pushObject(state, found); else lua_pushnil(state);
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
    luaL_getmetatable(state, OBJECT_METATABLE);
    lua_getfield(state, -1, "__runtime");
    auto* runtime = static_cast<LuauRuntime*>(lua_touserdata(state, -1));
    lua_pop(state, 2);
    lua_pushboolean(state, runtime && object && runtime->scene_.isA(object, className));
    return 1;
}

int LuauRuntime::objectGetAttributeThunk(lua_State* state) {
    SceneObject* object = checkObject(state, 1);
    const char* name = luaL_checkstring(state, 2);
    luaL_getmetatable(state, OBJECT_METATABLE); lua_getfield(state, -1, "__runtime");
    auto* runtime = static_cast<LuauRuntime*>(lua_touserdata(state, -1)); lua_pop(state, 2);
    const auto value = (runtime && object) ? runtime->scene_.getAttribute(object, name) : std::nullopt;
    if (value) pushPropertyValue(state, *value); else lua_pushnil(state);
    return 1;
}

int LuauRuntime::objectSetAttributeThunk(lua_State* state) {
    SceneObject* object = checkObject(state, 1); const char* name = luaL_checkstring(state, 2);
    luaL_getmetatable(state, OBJECT_METATABLE); lua_getfield(state, -1, "__runtime");
    auto* runtime = static_cast<LuauRuntime*>(lua_touserdata(state, -1)); lua_pop(state, 2);
    if (!runtime || !object) { luaL_error(state, "NEXORA: DataModel host is unavailable"); return 0; }
    if (lua_isnil(state, 3)) { runtime->scene_.removeAttribute(object, name); return 0; }
    nexora::scene::PropertyValue value;
    if (!readPropertyValue(state, 3, value) || !runtime->scene_.setAttribute(object, name, std::move(value)))
        luaL_error(state, "NEXORA: unsupported attribute value"); return 0;
    return 0;
}

int LuauRuntime::objectGetAttributesThunk(lua_State* state) {
    SceneObject* object = checkObject(state, 1);
    lua_newtable(state);
    if (!object) return 1;
    for (const auto& [name, value] : object->attributes) {
        pushPropertyValue(state, value);
        lua_setfield(state, -2, name.c_str());
    }
    return 1;
}

int LuauRuntime::objectAddTagThunk(lua_State* state) {
    SceneObject* object = checkObject(state, 1); const char* tag = luaL_checkstring(state, 2);
    luaL_getmetatable(state, OBJECT_METATABLE); lua_getfield(state, -1, "__runtime");
    auto* runtime = static_cast<LuauRuntime*>(lua_touserdata(state, -1)); lua_pop(state, 2);
    if (!runtime || !object || !runtime->scene_.addTag(object, tag)) { luaL_error(state, "NEXORA: could not add tag"); return 0; }
    return 0;
}

int LuauRuntime::objectRemoveTagThunk(lua_State* state) {
    SceneObject* object = checkObject(state, 1); const char* tag = luaL_checkstring(state, 2);
    luaL_getmetatable(state, OBJECT_METATABLE); lua_getfield(state, -1, "__runtime");
    auto* runtime = static_cast<LuauRuntime*>(lua_touserdata(state, -1)); lua_pop(state, 2);
    if (runtime && object) runtime->scene_.removeTag(object, tag);
    return 0;
}

int LuauRuntime::objectHasTagThunk(lua_State* state) {
    SceneObject* object = checkObject(state, 1); const char* tag = luaL_checkstring(state, 2);
    luaL_getmetatable(state, OBJECT_METATABLE); lua_getfield(state, -1, "__runtime");
    auto* runtime = static_cast<LuauRuntime*>(lua_touserdata(state, -1)); lua_pop(state, 2);
    lua_pushboolean(state, runtime && object && runtime->scene_.hasTag(object, tag));
    return 1;
}

int LuauRuntime::objectGetTagsThunk(lua_State* state) {
    SceneObject* object = checkObject(state, 1); lua_newtable(state);
    if (!object) return 1;
    int index = 1; for (const auto& tag : object->tags) { lua_pushlstring(state, tag.data(), tag.size()); lua_rawseti(state, -2, index++); }
    return 1;
}

int LuauRuntime::objectGetDescendantsThunk(lua_State* state) {
    SceneObject* object = checkObject(state, 1);
    luaL_getmetatable(state, OBJECT_METATABLE); lua_getfield(state, -1, "__runtime");
    auto* runtime = static_cast<LuauRuntime*>(lua_touserdata(state, -1)); lua_pop(state, 2);
    lua_newtable(state); if (!runtime || !object) return 1;
    int index = 1; for (auto* child : runtime->scene_.getDescendants(object)) { pushObject(state, child); lua_rawseti(state, -2, index++); }
    return 1;
}

int LuauRuntime::objectGetFullNameThunk(lua_State* state) {
    SceneObject* object = checkObject(state, 1);
    luaL_getmetatable(state, OBJECT_METATABLE); lua_getfield(state, -1, "__runtime");
    auto* runtime = static_cast<LuauRuntime*>(lua_touserdata(state, -1)); lua_pop(state, 2);
    const std::string fullName = (runtime && object) ? runtime->scene_.getFullName(object) : std::string{};
    lua_pushlstring(state, fullName.data(), fullName.size()); return 1;
}

int LuauRuntime::objectDestroyThunk(lua_State* state) {
    SceneObject* object = checkObject(state, 1);
    luaL_getmetatable(state, OBJECT_METATABLE); lua_getfield(state, -1, "__runtime");
    auto* runtime = static_cast<LuauRuntime*>(lua_touserdata(state, -1)); lua_pop(state, 2);
    if (!runtime || !object || !runtime->scene_.destroy(object)) { luaL_error(state, "NEXORA: Instance cannot be destroyed"); return 0; }
    return 0;
}

bool LuauRuntime::loadNexoraServices(std::string_view source) {
    if (!state_) return false;

    if (servicesLoaded_) {
        write("[NEXORA Luau] Services already loaded.");
        return false;
    }

    size_t bytecodeSize = 0;
    char* bytecode = compile(source, &bytecodeSize);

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
                          std::string_view chunkName,
                          nexora::scene::SceneObject* script) {
    if (!state_) return false;

    if (!servicesLoaded_) {
        write("[NEXORA Luau] Cannot execute scripts before services bootstrap.");
        return false;
    }

    size_t bytecodeSize = 0;
    char* bytecode = compile(source, &bytecodeSize);

    if (!bytecode) {
        write("[NEXORA Luau] Compilation failed: no bytecode produced.");
        return false;
    }

    lua_State* thread = lua_newthread(state_);
    luaL_sandboxthread(thread);
    if (script) {
        pushObject(thread, script);
        lua_setglobal(thread, "script");
    }

    const std::string name(chunkName);
    const int loadStatus = luau_load(
        thread, name.c_str(), bytecode, bytecodeSize, 0
    );
    std::free(bytecode);

    deadline_ = std::chrono::steady_clock::now() + timeLimit_;
    const bool ok = loadStatus == 0 && lua_pcall(thread, 0, 0, 0) == 0;
    deadline_ = std::chrono::steady_clock::time_point::max();
    if (!ok) {
        const char* error = lua_tostring(thread, -1);
        write(error ? error : "[NEXORA Luau] Script failed.");
    }

    lua_pop(state_, 1); // release the script thread
    lua_gc(state_, LUA_GCCOLLECT, 0);
    return ok;
}

int LuauRuntime::waitThunk(lua_State* state) {
    const double seconds = luaL_optnumber(state, 1, 0);
    if (!lua_isyieldable(state)) luaL_error(state, "NEXORA: wait() only works in Play scripts");
    lua_pushnumber(state, seconds);
    return lua_yield(state, 1);
}

int LuauRuntime::requireThunk(lua_State* state) {
    SceneObject* module = checkObject(state, 1);
    if (module->destroyed || module->className != "ModuleScript") luaL_error(state, "NEXORA: require() needs a ModuleScript");

    luaL_findtable(state, LUA_REGISTRYINDEX, "nexora_modules", 1);
    lua_getfield(state, -1, module->id.c_str());
    if (!lua_isnil(state, -1)) return 1;
    lua_pop(state, 1);

    lua_State* thread = lua_newthread(state);
    luaL_sandboxthread(thread);
    pushObject(thread, module);
    lua_setglobal(thread, "script");
    const std::string chunk = "=" + module->name;
    size_t size = 0;
    char* bytecode = compile(module->source, &size);
    const int status = luau_load(thread, chunk.c_str(), bytecode, size, 0);
    std::free(bytecode);
    if (status != 0) luaL_error(state, "%s", lua_tostring(thread, -1));
    lua_xmove(thread, state, 1);
    lua_call(state, 0, 1); // a module body cannot wait()
    lua_pushvalue(state, -1);
    lua_setfield(state, -4, module->id.c_str());
    return 1;
}

int LuauRuntime::gameIndexThunk(lua_State* state) {
    const char* name = luaL_checkstring(state, 2);
    if (auto* service = handleScene(state).getService(name)) pushObject(state, service);
    else lua_pushnil(state);
    return 1;
}

bool LuauRuntime::resume(Task& task, int arguments) {
    deadline_ = std::chrono::steady_clock::now() + timeLimit_;
    const int status = lua_resume(task.thread, nullptr, arguments);
    deadline_ = std::chrono::steady_clock::time_point::max();
    if (status == LUA_YIELD) {
        const double seconds = lua_gettop(task.thread) > 0 ? lua_tonumber(task.thread, -1) : 0;
        lua_settop(task.thread, 0);
        task.since = clock_;
        task.wake = clock_ + (seconds > 0 ? seconds : 0);
        return true;
    }
    if (status != LUA_OK) {
        const char* error = lua_tostring(task.thread, -1);
        write(error ? error : "Script failed.");
    }
    lua_unref(state_, task.ref);
    return false;
}

void LuauRuntime::startScript(nexora::scene::SceneObject* script) {
    if (!state_ || !servicesLoaded_ || !script) return;
    size_t size = 0;
    char* bytecode = compile(script->source, &size);
    if (tasks_.size() >= maxTasks) { write("NEXORA: too many scripts; " + script->name + " was not started."); return; }
    Task task{lua_newthread(state_), 0, clock_, clock_, false};
    task.ref = lua_ref(state_, -1);
    lua_pop(state_, 1);
    luaL_sandboxthread(task.thread);
    pushObject(task.thread, script);
    lua_setglobal(task.thread, "script");
    const std::string chunk = "=" + script->name;
    const int status = luau_load(task.thread, chunk.c_str(), bytecode, size, 0);
    std::free(bytecode);
    if (status != 0) {
        write(lua_tostring(task.thread, -1));
        lua_unref(state_, task.ref);
        return;
    }
    tasks_.push_back(task); // first runs in advance(), within the frame budget
}

void LuauRuntime::advance(double seconds) {
    clock_ += seconds;
    // All scripts together get a limited slice of each frame. Scripts that do not fit
    // are first in line on the next one.
    const auto stop = std::chrono::steady_clock::now() + std::chrono::milliseconds(100);
    const std::size_t count = tasks_.size();
    std::vector<Task> kept;
    kept.reserve(count);
    std::size_t next = 0;
    bool cut = false;
    const std::size_t first = count ? nextTask_ % count : 0;
    for (std::size_t n = 0; n < count; ++n) {
        Task task = tasks_[(first + n) % count];
        if (!cut && std::chrono::steady_clock::now() >= stop) { cut = true; next = kept.size(); }
        if (cut || task.wake > clock_) { kept.push_back(task); continue; }
        int arguments = 0;
        if (task.started) { lua_pushnumber(task.thread, clock_ - task.since); arguments = 1; }
        task.started = true;
        if (resume(task, arguments)) kept.push_back(task);
    }
    tasks_ = std::move(kept);
    nextTask_ = next;
}

} // namespace nexora::scripting
