#pragma once

#include "nexora/scene/Scene.hpp"

#include <functional>
#include <memory>
#include <vector>
#include <string_view>

struct lua_State;

namespace nexora::scripting {

enum class ScriptContext { Server, Client, Module };

class LuauRuntime {
public:
    using Output = std::function<void(std::string_view)>;

    explicit LuauRuntime(ScriptContext context, nexora::scene::Scene& scene, Output output = {});
    ~LuauRuntime();

    LuauRuntime(const LuauRuntime&) = delete;
    LuauRuntime& operator=(const LuauRuntime&) = delete;

    bool loadNexoraServices(std::string_view source);

    bool execute(std::string_view source,
                 std::string_view chunkName = "NEXORA Script");

    ScriptContext context() const noexcept { return context_; }
    bool servicesLoaded() const noexcept { return servicesLoaded_; }

private:
    static int printThunk(lua_State* state);
    static int instanceNewThunk(lua_State* state);
    static int getServiceThunk(lua_State* state);
    static int objectIndexThunk(lua_State* state);
    static int objectNewIndexThunk(lua_State* state);
    static int objectAddChildThunk(lua_State* state);
    static int objectGetChildrenThunk(lua_State* state);
    static int objectFindFirstChildThunk(lua_State* state);
    static int objectIsAThunk(lua_State* state);
    static int objectEqualThunk(lua_State* state);
    static int objectGetAttributeThunk(lua_State* state);
    static int objectSetAttributeThunk(lua_State* state);
    static int objectGetAttributesThunk(lua_State* state);
    static int objectAddTagThunk(lua_State* state);
    static int objectRemoveTagThunk(lua_State* state);
    static int objectHasTagThunk(lua_State* state);
    static int objectGetTagsThunk(lua_State* state);
    static int objectGetDescendantsThunk(lua_State* state);
    static int objectGetFullNameThunk(lua_State* state);
    static int objectDestroyThunk(lua_State* state);

    void write(std::string_view message) const;
    void registerEngineApi();

    lua_State* state_ = nullptr;
    ScriptContext context_;
    Output output_;
    nexora::scene::Scene& scene_;
    bool servicesLoaded_ = false;
};

} // namespace nexora::scripting
