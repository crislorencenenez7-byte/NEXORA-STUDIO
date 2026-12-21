-- ReplicatedStorage/Shared.luau
-- Example reusable module. Server/client require support is a later runtime stage.

local Shared = {}

function Shared.Greet(name: string): string
    return "Hello, " .. name
end

return Shared
