# NEXORA Luau Feature Pack (1–8)

Version: 1.0.0  
Target: NEXORA Studio / Luau VM / C++20 host

This ZIP groups the first-pass implementations for the eight requested Luau areas into one portable package.

## Included

1. **Instance API helpers** — native `Instance.new` facade, descendant traversal, child lookup, `IsA` helper.
2. **Data types** — starter `Vector3`, `Color3`, `CFrame`, and `UDim2` constructors/operators.
3. **Events** — `Connect`, `Once`, `Disconnect`, `Fire`, and coroutine-oriented `Wait`.
4. **Task scheduler** — `task.spawn`, `task.defer`, `task.delay`, `task.wait`, cancellation, and manual frame stepping.
5. **Module registry** — named module registration, cached `Require`, cache clearing, circular-dependency guard.
6. **Script lifecycle** — Server/Client context tags and `Start`, `Stop`, `Restart`.
7. **Client/Server APIs** — in-process `RemoteEvent` and `RemoteFunction` interfaces.
8. **Physics helpers** — AABB raycast and starter gravity/velocity stepping.

## Honest implementation status

This is a **first-pass Luau service layer**, not a claim that all Roblox-equivalent engine systems are complete. It builds on the current native Scene/Instance bridge. The Scene-backed Instance object model must stay in C++; do not create a second scene graph. Host integration is needed to load this service bundle into the same Luau VM, call `Nexora.Step(dt)` each frame, and connect native collision events and real client/server transport.

The networking functions currently operate in-process only. Physics is a starter helper, not a full collision solver. The data types are Lua tables unless native types already exist. Full ModuleScript source loading still needs a host loader.

See `integration/RuntimeIntegration.md` before copying this into the live project.

## Quick API sketch

```lua
local part = Instance.new("Part")
part.Name = "TrainingBlock"
part.Position = Vector3.new(0, 5, 0)
part.Anchored = true
part.Parent = workspace

local event = Nexora.Signal.new()
event:Connect(function(value)
    print(value)
end)
event:Fire("Hello NEXORA")

task.spawn(function()
    print("Started")
    task.wait(1)
    print("One second later")
end)

Nexora.RegisterModule("MathConfig", function()
    return {Multiplier=20}
end)
local config = Nexora.Require("MathConfig")

local serverScript = Nexora.Script.new("Main", "Server", function()
    print("Server script started")
end)
serverScript:Start()

local remote = Nexora.RemoteEvent.new("Notify")
remote.OnServerEvent:Connect(function(playerId, message)
    print(playerId, message)
end)

-- Call from the host once per frame:
Nexora.Step(deltaSeconds)
Nexora.Physics.Step(workspace, deltaSeconds)
```

## Files

- `src/NexoraServices.lua` — single bootstrap bundle; no `require()` needed to load the package itself.
- `tests/feature_smoke.lua` — smoke checks to run inside the existing Luau VM after loading the bundle.
- `examples/server.lua` and `examples/client.lua` — usage examples.
- `integration/RuntimeIntegration.md` — required C++ host load order and boundaries.
