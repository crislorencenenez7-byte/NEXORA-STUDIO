#pragma once

#include "nexora/scene/Scene.hpp"

#include <chrono>
#include <cstddef>
#include <functional>
#include <memory>
#include <vector>
#include <string_view>
#include <vector>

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
                 std::string_view chunkName = "NEXORA Script",
                 nexora::scene::SceneObject* script = nullptr);

    // Play scripts: each runs on its own thread and may wait(). Call advance() every frame.
    void startScript(nexora::scene::SceneObject* script);
    void advance(double seconds);

    // Applies to every later execute() call.
    void setTimeLimit(std::chrono::milliseconds limit) noexcept { timeLimit_ = limit; }
    void setMemoryLimit(std::size_t bytes) noexcept { memory_.limit = bytes; }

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

    static int waitThunk(lua_State* state);
    static int requireThunk(lua_State* state);
    static int gameIndexThunk(lua_State* state);
    struct Task { lua_State* thread; int ref; double wake; double since; bool started; };
    static constexpr std::size_t maxTasks = 200;
    std::size_t nextTask_ = 0;
    bool resume(Task& task, int arguments);
    std::vector<Task> tasks_;
    double clock_ = 0;
    static void interruptThunk(lua_State* state, int gc);
    static void* allocate(void* userData, void* pointer, std::size_t oldSize, std::size_t newSize);

    struct Memory {
        std::size_t used = 0;
        std::size_t limit = 64 * 1024 * 1024;
    };
    Memory memory_;
    std::chrono::milliseconds timeLimit_{1000};
    std::chrono::steady_clock::time_point deadline_ = std::chrono::steady_clock::time_point::max();

    void write(std::string_view message) const;
    void registerEngineApi();

    lua_State* state_ = nullptr;
    ScriptContext context_;
    Output output_;
    nexora::scene::Scene& scene_;
    bool servicesLoaded_ = false;
};

} // namespace nexora::scripting
