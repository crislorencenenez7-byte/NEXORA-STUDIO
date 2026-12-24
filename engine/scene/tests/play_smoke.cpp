#include "nexora/runtime/PlayWorld.hpp"

#include <cmath>
#include <iostream>

using namespace nexora;
using scene::Vector3Value;

int main() {
    int failures = 0;
    auto check = [&](bool condition, const char* label) {
        if (!condition) { std::cerr << "FAIL: " << label << '\n'; ++failures; }
    };
    scene::DataModel edit;
    auto part = [&](const char* cls, Vector3Value position, Vector3Value size) {
        auto* item = edit.createInstance(cls);
        edit.setProperty(item, "Position", position);
        edit.setProperty(item, "Size", size);
        edit.setParentInstance(item, edit.workspace());
    };
    part("Part", {0, -0.5, 0}, {64, 1, 64});      // ground, top at 0
    part("SpawnLocation", {0, 0.2, 0}, {6, 0.4, 6});
    part("Part", {12, 4, 0}, {2, 8, 20});         // wall at x = 11
    part("Part", {0, 0.4, 10}, {6, 0.8, 4});      // low step
    const std::string before = edit.serialize();

    runtime::PlayWorld world(before);
    check(world.ok(), "character created");
    check(std::fabs(world.feet().y - 0.4) < 1e-6, "spawns on the SpawnLocation");
    check(world.character()->children.size() == 8, "humanoid, root and six limbs");
    auto run = [&](double seconds, runtime::PlayInput input) {
        for (int i = 0; i < static_cast<int>(seconds * 60); ++i) world.step(1.0 / 60, input);
    };
    run(0.5, {});
    check(world.grounded(), "rests on the ground");
    world.step(1.0 / 60, {0, 0, true});
    run(0.2, {});
    check(world.feet().y > 3 && !world.grounded(), "jumps");
    run(1, {});
    check(world.grounded() && std::fabs(world.feet().y - 0.4) < 1e-3, "lands again");
    run(2, {1, 0, false});
    check(world.feet().x > 9 && world.feet().x <= 10.01, "wall stops the character");
    run(0.625, {-1, 0, false});
    run(0.625, {0, 1, false});
    check(world.feet().z > 9 && std::fabs(world.feet().y - 0.8) < 1e-3, "walks up a low step");
    int ticks = 0;
    while (world.respawns() == 0 && ticks++ < 600) world.step(1.0 / 60, {-1, 0, false});
    check(world.respawns() == 1 && std::fabs(world.feet().x) < 0.3, "falls off the edge and respawns");
    check(edit.serialize() == before, "edit model is untouched");

    if (failures) return 1;
    std::cout << "PASS: play smoke.\n";
    return 0;
}
