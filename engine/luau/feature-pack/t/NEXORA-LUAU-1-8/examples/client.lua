-- Example client-side setup. Transport is in-process until native networking exists.
local messageSignal = Nexora.Signal.new()
messageSignal:Connect(function(text)
    print("[CLIENT]", text)
end)
messageSignal:Fire("Client script started")

local controller = Nexora.Script.new("ClientController", "Client", function()
    print("Client controller running")
end)
controller:Start()
Nexora.Step(0)
