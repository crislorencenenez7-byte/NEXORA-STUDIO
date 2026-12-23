#include "nexora/LuauRuntime.hpp"

#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> output;

    nexora::scripting::LuauRuntime server(
        nexora::scripting::ScriptContext::Server,
        [&](std::string_view message) {
            output.emplace_back(message);
            std::cout << "[SERVER] " << message << '\n';
        }
    );

    const bool success = server.execute(
        "local score: number = 100\n"
        "local playerName: string = 'NEXORA Player'\n"
        "print('Luau execution successful')\n"
        "print(playerName, score)\n"
        "print(10 + 20)\n",
        "NEXORA_Server_Test"
    );

    if (!success || output.size() < 4) {
        std::cerr << "FAIL: Luau execution test failed.\n";
        return 1;
    }

    std::cout << "PASS: Native Luau execution works.\n";
    return 0;
}
