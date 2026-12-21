# Integration into the existing NEXORA Luau runtime

This pack is deliberately loaded **after** the native `Instance`/`Scene` bindings. It is a Luau service layer, not a replacement for `engine/scene` or the existing C++ `LuauRuntime`.

## Add the files

Copy `src/NexoraServices.lua` into a stable runtime asset location, for example:

`engine/luau/stdlib/NexoraServices.lua`

Copy the tests and examples into `engine/luau/tests/feature_pack/` and `engine/luau/examples/`.

## Load order

1. Create the Luau VM.
2. Register native `Instance`, `workspace`, `game`, and Scene-backed properties.
3. Compile and execute `NexoraServices.lua` once per VM.
4. Only then execute user scripts.
5. Call `Nexora.Step(deltaSeconds)` once per simulation frame from the host.
6. Call `Nexora.Physics.Step(workspace, deltaSeconds)` only while physics simulation is enabled.

## C++ host hook (pseudocode)

The existing runtime should add a bootstrap method that compiles and executes the service source using the same Luau compiler/VM path already used for user scripts. Do not use a second VM: the services and scripts must share the same `lua_State`.

```cpp
// Pseudocode: adapt to the exact helper names in LuauRuntime.cpp.
void LuauRuntime::loadNexoraServices(std::string_view source) {
    // compile source with Luau::compile(...)
    // luau_load(state_, "@NexoraServices", bytecode.data(), bytecode.size(), 0)
    // lua_pcall(state_, 0, 1, 0)
    // report compile/runtime errors through the existing Output callback
}
```

## Important compatibility boundary

The feature pack expects the existing native bridge to provide:

- `Instance.new(className)`
- `workspace`
- BasePart properties `Position`, `Size`, `Anchored`, `CanCollide`, and `Parent`
- `GetChildren`, `GetDescendants`, `FindFirstChild`, and `IsA` (where available)

If the current C++ bridge uses different names or value marshalling, adapt that bridge rather than silently storing a second scene graph in Lua.

## Feature boundaries

- `Instance`: helper facade around the existing native Scene; it does not add missing C++ instance methods by itself.
- `Vector3`, `Color3`, `CFrame`, `UDim2`: Lua table values unless the native host already registered equivalent value types. Native `Position` setters must accept the host's expected value representation.
- Events: cooperative Lua callbacks, not engine-wide physics events yet. `Touched` must be fired by the native physics/collision system.
- Tasks: cooperative scheduler. The host must call `Nexora.Step(dt)` regularly. `task.wait` only works inside a coroutine managed by this scheduler.
- Modules: explicit `RegisterModule`/`Require` registry. Native ModuleScript source loading still needs to delegate to this registry or add a source loader.
- Lifecycle: lightweight script runner; it is not yet a full Roblox scheduler or permission sandbox.
- Networking: in-process RemoteEvent/RemoteFunction abstractions only. No sockets, multiplayer replication, or security boundary is implemented.
- Physics: starter AABB raycast and simple gravity integration. Not a rigid-body solver, collision response, or production physics engine.

## Suggested verification

Load `src/NexoraServices.lua`, then run `tests/feature_smoke.lua` using the existing smoke-test runner. Test Scene-backed instance behavior separately using the same injected `nexora::scene::Scene` that the Luau runtime receives.
