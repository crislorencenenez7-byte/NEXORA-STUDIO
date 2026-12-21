-- Run this only after loading src/NexoraServices.lua and native NEXORA bindings.
local n = Nexora
assert(n and n.FeaturePackVersion == "1.0.0")

-- 2) Data types
local a = Vector3.new(1, 2, 3)
local b = Vector3.new(2, 3, 4)
assert((a+b).X == 3 and (a+b).Y == 5 and (a+b).Z == 7)
assert(Color3.fromRGB(255, 128, 0).R == 1)
assert(UDim2.fromOffset(10, 20).Y.Offset == 20)

-- 3) Events
local signal = n.Signal.new()
local calls = 0
local connection = signal:Connect(function(value) calls += value end)
signal:Fire(2)
assert(calls == 2 and connection:IsConnected())
connection:Disconnect()
signal:Fire(4)
assert(calls == 2)

-- 4) Scheduler
local scheduled = false
task.spawn(function() scheduled = true end)
n.Step(0)
assert(scheduled == true)

-- 5) Module registry and caching
local factoryCalls = 0
n.RegisterModule("SmokeModule", function()
    factoryCalls += 1
    return {Answer=42}
end)
assert(n.Require("SmokeModule").Answer == 42)
assert(n.Require("SmokeModule").Answer == 42)
assert(factoryCalls == 1)

-- 6) Script lifecycle
local scriptRuns = 0
local scriptObject = n.Script.new("SmokeScript", "Server", function() scriptRuns += 1 end)
assert(scriptObject:Start())
n.Step(0)
assert(scriptRuns == 1 and scriptObject.State == "Stopped")

-- 7) In-process networking
local remote = n.RemoteEvent.new("SmokeRemote")
local received = false
remote:ConnectClient("player-1", function(value) received = value == "hello" end)
remote:FireClient("player-1", "hello")
assert(received)
local serverReceived = false
remote.OnServerEvent:Connect(function(playerId, value)
    serverReceived = playerId == "player-1" and value == "ping"
end)
remote:FireServer("player-1", "ping")
assert(serverReceived)

-- 1) Instance API requires the native Scene bridge.
assert(type(n.Instance.new) == "function")

-- 8) Physics API surface. Actual scene raycast is tested with native BaseParts.
assert(type(n.Physics.Raycast) == "function")
assert(type(n.Physics.Step) == "function")

print("PASS: NEXORA Luau feature pack smoke tests.")
