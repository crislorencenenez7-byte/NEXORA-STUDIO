#pragma once

#include "nexora/scene/Scene.hpp"

#include <string>
#include <string_view>
#include <vector>

namespace nexora::runtime {

struct PlayInput {
    double moveX = 0; // world-space direction, length up to 1
    double moveZ = 0;
    bool jump = false;
};

// One play-test: a private copy of the edit DataModel plus a spawned character.
// Destroying it discards every runtime change.
//
// Physics is deliberately small: the character is a box, and every CanCollide part is a
// static box (rotated, ball and cylinder parts use their bounding box). Parts do not fall.
class PlayWorld {
public:
    explicit PlayWorld(std::string_view editSnapshot);

    bool ok() const noexcept { return character_ != nullptr; }
    void step(double seconds, const PlayInput& input);
    void tune(double walkSpeed, double jumpPower);
    void respawn(); // back to the SpawnLocation

    scene::DataModel& model() noexcept { return model_; }
    scene::SceneObject* character() noexcept { return character_; }
    scene::Vector3Value feet() const noexcept { return feet_; }
    double yaw() const noexcept { return yaw_; }
    double walkSpeed() const noexcept { return walk_; }
    double jumpPower() const noexcept { return jump_; }
    bool grounded() const noexcept { return grounded_; }
    int respawns() const noexcept { return respawns_; }

    static constexpr double fallLimit = -50;

private:
    struct Box { scene::Vector3Value min, max; };
    void collectColliders();
    void buildCharacter();
    void substep(double seconds, const PlayInput& input);
    void placeRig();
    void readScriptChanges();
    scene::SceneObject* rootPart() const noexcept;
    bool overlaps(const Box& box, double x, double y, double z) const noexcept;

    scene::DataModel model_;
    scene::SceneObject* character_ = nullptr;
    std::vector<Box> colliders_;
    scene::Vector3Value feet_{};
    scene::Vector3Value spawn_{0, 10, 0};
    scene::Vector3Value placed_{};
    double velocityY_ = 0, yaw_ = 0, walk_ = 16, jump_ = 50;
    bool grounded_ = false;
    int respawns_ = 0;
};

} // namespace nexora::runtime
