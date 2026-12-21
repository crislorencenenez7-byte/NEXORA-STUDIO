-- NEXORA Luau Feature Pack 1-8
-- Pure-Luau service layer. Load AFTER the native NEXORA Instance/Scene bindings.
-- This does not replace the native Scene implementation or provide real networking/rigid-body physics.

local Nexora = rawget(_G, "Nexora") or {}
_G.Nexora = Nexora

-- -----------------------------------------------------------------------------
-- 1) Instance API helpers
-- Native Instance.new / Scene objects are supplied by NEXORA's C++ host.
-- These helpers deliberately avoid replacing native userdata/metatables.
-- -----------------------------------------------------------------------------
Nexora.Instance = Nexora.Instance or {}

function Nexora.Instance.new(className)
    assert(type(Instance) == "table" and type(Instance.new) == "function",
        "NEXORA native Instance.new is not registered")
    return Instance.new(className)
end

function Nexora.Instance.findFirstChild(parent, name, recursive)
    assert(parent ~= nil, "parent is required")
    if type(parent.FindFirstChild) == "function" then
        return parent:FindFirstChild(name, recursive == true)
    end
    local children = parent:GetChildren()
    for _, child in ipairs(children) do
        if child.Name == name then return child end
    end
    if recursive then
        for _, child in ipairs(children) do
            local found = Nexora.Instance.findFirstChild(child, name, true)
            if found then return found end
        end
    end
    return nil
end

function Nexora.Instance.getDescendants(root)
    assert(root ~= nil, "root is required")
    if type(root.GetDescendants) == "function" then
        return root:GetDescendants()
    end
    local result = {}
    local function visit(node)
        for _, child in ipairs(node:GetChildren()) do
            table.insert(result, child)
            visit(child)
        end
    end
    visit(root)
    return result
end

function Nexora.Instance.isA(object, className)
    return object ~= nil and type(object.IsA) == "function" and object:IsA(className)
end

-- -----------------------------------------------------------------------------
-- 2) Basic data types: Vector3, Color3, CFrame, UDim2
-- Tables are used until native value types are exposed by the C++ host.
-- -----------------------------------------------------------------------------
local Vector3 = {}
local vectorMt = {}
vectorMt.__index = Vector3
vectorMt.__add = function(a, b) return Vector3.new(a.X+b.X, a.Y+b.Y, a.Z+b.Z) end
vectorMt.__sub = function(a, b) return Vector3.new(a.X-b.X, a.Y-b.Y, a.Z-b.Z) end
vectorMt.__unm = function(a) return Vector3.new(-a.X, -a.Y, -a.Z) end
vectorMt.__mul = function(a, b)
    if type(a) == "number" then return Vector3.new(a*b.X, a*b.Y, a*b.Z) end
    if type(b) == "number" then return Vector3.new(a.X*b, a.Y*b, a.Z*b) end
    return Vector3.new(a.X*b.X, a.Y*b.Y, a.Z*b.Z)
end
vectorMt.__div = function(a, b) return Vector3.new(a.X/b, a.Y/b, a.Z/b) end
vectorMt.__tostring = function(v) return string.format("%.3f, %.3f, %.3f", v.X, v.Y, v.Z) end

function Vector3.new(x, y, z)
    return setmetatable({X=x or 0, Y=y or 0, Z=z or 0}, vectorMt)
end
function Vector3:Dot(other) return self.X*other.X + self.Y*other.Y + self.Z*other.Z end
function Vector3:Cross(other)
    return Vector3.new(self.Y*other.Z-self.Z*other.Y, self.Z*other.X-self.X*other.Z, self.X*other.Y-self.Y*other.X)
end
function Vector3:Magnitude() return math.sqrt(self:Dot(self)) end
function Vector3:Unit()
    local magnitude = self:Magnitude()
    if magnitude == 0 then return Vector3.new() end
    return self / magnitude
end
function Vector3:Lerp(other, alpha) return self + (other-self)*alpha end
Vector3.zero = Vector3.new(0,0,0)
Vector3.one = Vector3.new(1,1,1)
Vector3.xAxis = Vector3.new(1,0,0)
Vector3.yAxis = Vector3.new(0,1,0)
Vector3.zAxis = Vector3.new(0,0,1)

local Color3 = {}
function Color3.new(r, g, b) return {R=r or 0, G=g or 0, B=b or 0} end
function Color3.fromRGB(r, g, b) return Color3.new((r or 0)/255, (g or 0)/255, (b or 0)/255) end
function Color3.fromHex(hex)
    assert(type(hex) == "string", "hex must be a string")
    hex = hex:gsub("^#", "")
    assert(#hex == 6 and hex:match("^%x+$"), "expected RRGGBB")
    return Color3.fromRGB(tonumber(hex:sub(1,2),16), tonumber(hex:sub(3,4),16), tonumber(hex:sub(5,6),16))
end

local CFrame = {}
local cframeMt = {__index = CFrame}
function CFrame.new(x, y, z)
    if type(x) == "table" then
        return setmetatable({Position=x, Rotation=Vector3.zero}, cframeMt)
    end
    return setmetatable({Position=Vector3.new(x or 0, y or 0, z or 0), Rotation=Vector3.zero}, cframeMt)
end
function CFrame.fromPosition(position) return CFrame.new(position) end
function CFrame:ToPosition() return self.Position end

local UDim2 = {}
function UDim2.new(sx, ox, sy, oy)
    return {X={Scale=sx or 0, Offset=ox or 0}, Y={Scale=sy or 0, Offset=oy or 0}}
end
function UDim2.fromOffset(x, y) return UDim2.new(0, x, 0, y) end
function UDim2.fromScale(x, y) return UDim2.new(x, 0, y, 0) end

-- Preserve native value types if the host registered them already.
_G.Vector3 = Vector3
_G.Color3 = rawget(_G, "Color3") or Color3
_G.CFrame = rawget(_G, "CFrame") or CFrame
_G.UDim2 = rawget(_G, "UDim2") or UDim2
Nexora.Types = {Vector3=Vector3, Color3=Color3, CFrame=CFrame, UDim2=UDim2}

-- -----------------------------------------------------------------------------
-- 3) Events: Connect / Once / Disconnect / Fire / Wait
-- -----------------------------------------------------------------------------
local Signal = {}
Signal.__index = Signal
local Connection = {}
Connection.__index = Connection

function Signal.new()
    return setmetatable({_listeners={}, _nextId=0, _destroyed=false}, Signal)
end
function Signal:Connect(callback)
    assert(not self._destroyed, "signal is destroyed")
    assert(type(callback) == "function", "callback must be a function")
    self._nextId = self._nextId + 1
    local entry = {id=self._nextId, callback=callback, connected=true}
    table.insert(self._listeners, entry)
    return setmetatable({_signal=self, _entry=entry}, Connection)
end
function Signal:Once(callback)
    local connection
    connection = self:Connect(function(...)
        connection:Disconnect()
        callback(...)
    end)
    return connection
end
function Signal:Fire(...)
    if self._destroyed then return end
    local snapshot = table.clone(self._listeners)
    for _, entry in ipairs(snapshot) do
        if entry.connected then
            local ok, err = pcall(entry.callback, ...)
            if not ok then Nexora.Warn("Event callback error: " .. tostring(err)) end
        end
    end
end
function Signal:Wait()
    local thread = coroutine.running()
    assert(thread ~= nil, "Signal:Wait must be called from a coroutine")
    local connection
    connection = self:Connect(function(...)
        connection:Disconnect()
        local values = table.pack(...)
        task.spawn(function() coroutine.resume(thread, table.unpack(values, 1, values.n)) end)
    end)
    return coroutine.yield()
end
function Signal:Destroy()
    self._destroyed = true
    for _, entry in ipairs(self._listeners) do entry.connected = false end
    table.clear(self._listeners)
end
function Connection:Disconnect()
    if self._entry then self._entry.connected = false end
end
Connection.Destroy = Connection.Disconnect
function Connection:IsConnected() return self._entry ~= nil and self._entry.connected end
Nexora.Signal = Signal

-- -----------------------------------------------------------------------------
-- 4) Task scheduler
-- Cooperative scheduler; the host must call Nexora.Step(deltaSeconds) each frame.
-- task.wait yields and is intended for coroutines started with task.spawn/delay.
-- -----------------------------------------------------------------------------
local Scheduler = {now=0, queue={}, nextId=0, maxResumesPerStep=1000}
local taskApi = {}
local function enqueue(callback, delaySeconds, handle)
    Scheduler.nextId = Scheduler.nextId + 1
    local item = {
        id=Scheduler.nextId,
        callback=callback,
        due=Scheduler.now + math.max(0, delaySeconds or 0),
        handle=handle
    }
    table.insert(Scheduler.queue, item)
    return item
end
local function scheduleCoroutine(thread, delaySeconds, handle)
    enqueue(function()
        if handle.cancelled then return end
        local resumed = table.pack(coroutine.resume(thread))
        if not resumed[1] then
            Nexora.Warn("Scheduled task error: " .. tostring(resumed[2]))
            return
        end
        if coroutine.status(thread) ~= "dead" then
            local yielded = resumed[2]
            local delayFor = (type(yielded) == "table" and yielded.__nexoraWait)
                and math.max(0, yielded.duration or 0) or 0
            scheduleCoroutine(thread, delayFor, handle)
        end
    end, delaySeconds, handle)
end
local function startTask(fn, delaySeconds, args)
    assert(type(fn) == "function", "task callback must be a function")
    local handle = {cancelled=false}
    function handle:Cancel() self.cancelled=true end
    local thread = coroutine.create(function()
        fn(table.unpack(args, 1, args.n))
    end)
    scheduleCoroutine(thread, delaySeconds, handle)
    return handle
end
function taskApi.spawn(fn, ...)
    return startTask(fn, 0, table.pack(...))
end
function taskApi.defer(fn, ...)
    return startTask(fn, 0, table.pack(...))
end
function taskApi.delay(seconds, fn, ...)
    return startTask(fn, seconds, table.pack(...))
end
function taskApi.wait(seconds)
    return coroutine.yield({__nexoraWait=true, duration=math.max(0, seconds or 0)})
end
function taskApi.cancel(handle)
    if type(handle) == "table" and type(handle.Cancel) == "function" then handle:Cancel() end
end
function Nexora.Step(deltaSeconds)
    assert(type(deltaSeconds) == "number" and deltaSeconds >= 0, "deltaSeconds must be >= 0")
    Scheduler.now = Scheduler.now + deltaSeconds
    local resumes = 0
    while resumes < Scheduler.maxResumesPerStep do
        table.sort(Scheduler.queue, function(a,b) return a.due < b.due end)
        local item = Scheduler.queue[1]
        if not item or item.due > Scheduler.now then break end
        table.remove(Scheduler.queue, 1)
        if not item.handle.cancelled then
            resumes = resumes + 1
            item.callback()
        end
    end
end

_G.task = taskApi
Nexora.Task = taskApi
Nexora.GetTime = function() return Scheduler.now end

-- -----------------------------------------------------------------------------
-- 5) Module registry: explicit registry + caching + circular dependency guard.
-- Host's global require can delegate to Nexora.Require when loading ModuleScripts.
-- -----------------------------------------------------------------------------
local ModuleRegistry = {factories={}, cache={}, loading={}}
function Nexora.RegisterModule(name, factory)
    assert(type(name) == "string" and name ~= "", "module name required")
    assert(type(factory) == "function", "module factory must be a function")
    ModuleRegistry.factories[name] = factory
    ModuleRegistry.cache[name] = nil
end
function Nexora.Require(name)
    assert(type(name) == "string", "Nexora.Require expects a module name")
    if ModuleRegistry.cache[name] ~= nil then return ModuleRegistry.cache[name] end
    local factory = ModuleRegistry.factories[name]
    assert(factory ~= nil, "module not registered: " .. name)
    assert(not ModuleRegistry.loading[name], "circular module dependency: " .. name)
    ModuleRegistry.loading[name] = true
    local ok, result = pcall(factory, Nexora.Require)
    ModuleRegistry.loading[name] = nil
    if not ok then error("module '" .. name .. "' failed: " .. tostring(result), 2) end
    if result == nil then result = true end
    ModuleRegistry.cache[name] = result
    return result
end
function Nexora.ClearModuleCache(name)
    if name then ModuleRegistry.cache[name] = nil else table.clear(ModuleRegistry.cache) end
end

-- -----------------------------------------------------------------------------
-- 6) Script lifecycle: Start / Stop / Restart + context tags
-- Scripts are cooperative tasks. Stopping takes effect at the next checkpoint.
-- -----------------------------------------------------------------------------
local Script = {}
Script.__index = Script
function Script.new(name, context, callback)
    assert(type(callback) == "function", "script callback must be a function")
    assert(context == "Server" or context == "Client", "context must be Server or Client")
    return setmetatable({Name=name or "Script", Context=context, State="Stopped", _callback=callback, _generation=0}, Script)
end
function Script:Start(...)
    if self.State == "Running" then return false end
    self.State = "Running"
    self._generation = self._generation + 1
    local generation = self._generation
    local args = table.pack(...)
    self._handle = task.spawn(function()
        local ok, err = pcall(self._callback, table.unpack(args, 1, args.n))
        if self._generation == generation then
            self.State = "Stopped"
            if not ok then Nexora.Warn(self.Name .. " failed: " .. tostring(err)) end
        end
    end)
    return true
end
function Script:Stop()
    if self.State ~= "Running" then return false end
    self.State = "Stopped"
    self._generation = self._generation + 1
    task.cancel(self._handle)
    return true
end
function Script:Restart(...)
    self:Stop()
    return self:Start(...)
end
Nexora.Script = Script

-- -----------------------------------------------------------------------------
-- 7) Client/server communication primitives
-- In-process transport only. Real device/network replication belongs to native host.
-- -----------------------------------------------------------------------------
local RemoteEvent = {}
RemoteEvent.__index = RemoteEvent
function RemoteEvent.new(name)
    return setmetatable({Name=name or "RemoteEvent", OnServerEvent=Signal.new(), _clients={}}, RemoteEvent)
end
function RemoteEvent:ConnectClient(playerId, callback)
    assert(playerId ~= nil, "playerId required")
    self._clients[playerId] = self._clients[playerId] or Signal.new()
    return self._clients[playerId]:Connect(callback)
end
function RemoteEvent:FireServer(playerId, ...)
    self.OnServerEvent:Fire(playerId, ...)
end
function RemoteEvent:FireClient(playerId, ...)
    local signal = self._clients[playerId]
    if signal then signal:Fire(...) end
end
function RemoteEvent:FireAllClients(...)
    for _, signal in pairs(self._clients) do signal:Fire(...) end
end
function RemoteEvent:RemoveClient(playerId)
    local signal = self._clients[playerId]
    if signal then signal:Destroy(); self._clients[playerId] = nil end
end

local RemoteFunction = {}
RemoteFunction.__index = RemoteFunction
function RemoteFunction.new(name)
    return setmetatable({Name=name or "RemoteFunction", OnServerInvoke=nil, _clientHandlers={}}, RemoteFunction)
end
function RemoteFunction:SetClientHandler(playerId, callback)
    assert(type(callback) == "function", "callback required")
    self._clientHandlers[playerId] = callback
end
function RemoteFunction:InvokeServer(playerId, ...)
    assert(type(self.OnServerInvoke) == "function", "OnServerInvoke is not set")
    return self.OnServerInvoke(playerId, ...)
end
function RemoteFunction:InvokeClient(playerId, ...)
    local callback = self._clientHandlers[playerId]
    assert(type(callback) == "function", "client handler not set")
    return callback(...)
end
Nexora.RemoteEvent = RemoteEvent
Nexora.RemoteFunction = RemoteFunction

-- -----------------------------------------------------------------------------
-- 8) Starter physics helpers: AABB raycast + optional gravity step.
-- Not a replacement for a production collision solver / rigid-body engine.
-- -----------------------------------------------------------------------------
local Physics = {Gravity=Vector3.new(0, -196.2, 0), _velocity=setmetatable({}, {__mode="k"})}
local function component(v, axis) return axis == 1 and v.X or (axis == 2 and v.Y or v.Z) end
local function rayAabb(origin, direction, center, size, maxDistance)
    local half = size * 0.5
    local minB, maxB = center-half, center+half
    local tMin, tMax = 0, maxDistance
    for axis=1,3 do
        local o, d = component(origin,axis), component(direction,axis)
        local mn, mx = component(minB,axis), component(maxB,axis)
        if math.abs(d) < 1e-8 then
            if o < mn or o > mx then return nil end
        else
            local t1, t2 = (mn-o)/d, (mx-o)/d
            if t1 > t2 then t1,t2=t2,t1 end
            if t1 > tMin then tMin=t1 end
            if t2 < tMax then tMax=t2 end
            if tMin > tMax then return nil end
        end
    end
    return tMin
end
function Physics.Raycast(root, origin, direction, maxDistance)
    assert(root and origin and direction, "root, origin and direction are required")
    local length = direction:Magnitude()
    if length == 0 then return nil end
    local unit = direction / length
    local limit = maxDistance or length
    local best, bestDistance = nil, limit
    for _, object in ipairs(Nexora.Instance.getDescendants(root)) do
        if Nexora.Instance.isA(object, "BasePart") and object.CanCollide ~= false then
            local ok, distance = pcall(rayAabb, origin, unit, object.Position, object.Size, bestDistance)
            if ok and distance and distance <= bestDistance then
                best, bestDistance = object, distance
            end
        end
    end
    if not best then return nil end
    return {Instance=best, Position=origin + unit*bestDistance, Distance=bestDistance}
end
function Physics.SetVelocity(part, velocity)
    assert(part ~= nil and velocity ~= nil, "part and velocity required")
    Physics._velocity[part] = velocity
end
function Physics.GetVelocity(part) return Physics._velocity[part] or Vector3.zero end
function Physics.Step(root, deltaSeconds)
    assert(type(deltaSeconds) == "number" and deltaSeconds >= 0, "deltaSeconds must be >= 0")
    for part, velocity in pairs(Physics._velocity) do
        if part.Parent ~= nil and part.Anchored ~= true then
            local nextVelocity = velocity + Physics.Gravity*deltaSeconds
            local nextPosition = part.Position + nextVelocity*deltaSeconds
            local ok = pcall(function() part.Position = nextPosition end)
            if ok then Physics._velocity[part] = nextVelocity end
        else
            Physics._velocity[part] = nil
        end
    end
end
Nexora.Physics = Physics

-- -----------------------------------------------------------------------------
-- Utilities / public metadata
-- -----------------------------------------------------------------------------
function Nexora.Warn(message)
    if type(warn) == "function" then warn("[NEXORA] " .. tostring(message))
    elseif type(print) == "function" then print("[NEXORA WARNING] " .. tostring(message)) end
end
Nexora.FeaturePackVersion = "1.0.0"
Nexora.FeaturePackFeatures = {
    "Instance API helpers", "Vector3/Color3/CFrame/UDim2", "Signals and connections",
    "Cooperative task scheduler", "Module registry and caching", "Script lifecycle",
    "In-process RemoteEvent/RemoteFunction", "AABB raycast and starter gravity step"
}

return Nexora
