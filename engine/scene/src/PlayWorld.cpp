#include "nexora/runtime/PlayWorld.hpp"

#include <algorithm>
#include <cmath>

namespace nexora::runtime {
namespace {

using scene::SceneObject;
using scene::Vector3Value;

constexpr double gravity = 196.2;
constexpr double maxFallSpeed = 200;
constexpr double halfWidth = 1.0;
constexpr double height = 5.2;
constexpr double stepHeight = 1.0;
constexpr double epsilon = 1e-4;
constexpr double tick = 1.0 / 240;

struct Limb { const char* name; double x, y, width, tall, depth; const char* color; double transparency; };
// y is the centre height above the feet. The character faces +Z, so its left is +X.
constexpr Limb rig[] = {
    {"HumanoidRootPart", 0, 3.0, 2, 2, 1, "#a3a2a5", 1},
    {"Head", 0, 4.6, 1.2, 1.2, 1.2, "#f5cd30", 0},
    {"Torso", 0, 3.0, 2, 2, 1, "#0d69ac", 0},
    {"Left Arm", 1.5, 3.0, 1, 2, 1, "#f5cd30", 0},
    {"Right Arm", -1.5, 3.0, 1, 2, 1, "#f5cd30", 0},
    {"Left Leg", 0.5, 1.0, 1, 2, 1, "#4b974b", 0},
    {"Right Leg", -0.5, 1.0, 1, 2, 1, "#4b974b", 0},
};

} // namespace

PlayWorld::PlayWorld(std::string_view editSnapshot) {
    std::string error;
    if (!model_.deserialize(editSnapshot, &error)) return;
    collectColliders();
    buildCharacter();
    respawn();
    respawns_ = 0;
}

void PlayWorld::collectColliders() {
    bool haveSpawn = false;
    colliders_.clear();
    for (auto* item : model_.getDescendants(model_.workspace())) {
        if (item->destroyed || !model_.isA(item, "BasePart") || (character_ && item->parent == character_)) continue;
        // Bounding box of the part after rotating it (XYZ order, degrees).
        const double toRadians = std::acos(-1.0) / 180;
        const double a = std::cos(item->rotation.x * toRadians), b = std::sin(item->rotation.x * toRadians);
        const double c = std::cos(item->rotation.y * toRadians), d = std::sin(item->rotation.y * toRadians);
        const double e = std::cos(item->rotation.z * toRadians), f = std::sin(item->rotation.z * toRadians);
        const double hx = item->size.x / 2, hy = item->size.y / 2, hz = item->size.z / 2;
        const double ex = std::fabs(c * e) * hx + std::fabs(c * f) * hy + std::fabs(d) * hz;
        const double ey = std::fabs(a * f + b * e * d) * hx + std::fabs(a * e - b * f * d) * hy + std::fabs(b * c) * hz;
        const double ez = std::fabs(b * f - a * e * d) * hx + std::fabs(b * e + a * f * d) * hy + std::fabs(a * c) * hz;
        const auto& p = item->position;
        if (!haveSpawn && item->className == "SpawnLocation") {
            spawn_ = {p.x, p.y + ey, p.z};
            haveSpawn = true;
        }
        if (item->canCollide) colliders_.push_back({{p.x - ex, p.y - ey, p.z - ez}, {p.x + ex, p.y + ey, p.z + ez}});
    }
}

void PlayWorld::buildCharacter() {
    auto* model = model_.createInstance("Model");
    model_.setProperty(model, "Name", std::string("Player"));
    model_.setParentInstance(model, model_.workspace());
    auto* humanoid = model_.createInstance("Humanoid");
    model_.setParentInstance(humanoid, model);
    model_.setAttribute(humanoid, "WalkSpeed", walk_);
    model_.setAttribute(humanoid, "JumpPower", jump_);
    for (const auto& limb : rig) {
        auto* part = model_.createInstance("Part");
        model_.setProperty(part, "Name", std::string(limb.name));
        model_.setProperty(part, "Size", Vector3Value{limb.width, limb.tall, limb.depth});
        model_.setProperty(part, "Color", std::string(limb.color));
        model_.setProperty(part, "Transparency", limb.transparency);
        model_.setProperty(part, "CanCollide", false);
        model_.setParentInstance(part, model);
    }
    character_ = model;
}

bool PlayWorld::overlaps(const Box& box, double x, double y, double z) const noexcept {
    return x + halfWidth > box.min.x + epsilon && x - halfWidth < box.max.x - epsilon
        && z + halfWidth > box.min.z + epsilon && z - halfWidth < box.max.z - epsilon
        && y + height > box.min.y + epsilon && y < box.max.y - epsilon;
}

void PlayWorld::respawn() {
    feet_ = spawn_;
    // If something occupies the spawn point, stand on top of it.
    for (bool moved = true; moved;) {
        moved = false;
        for (const auto& box : colliders_) {
            if (overlaps(box, feet_.x, feet_.y, feet_.z)) { feet_.y = box.max.y; moved = true; }
        }
    }
    velocityY_ = 0;
    grounded_ = false;
    ++respawns_;
    placeRig();
}

void PlayWorld::tune(double walkSpeed, double jumpPower) {
    if (std::isfinite(walkSpeed)) walk_ = std::clamp(walkSpeed, 0.0, 100.0);
    if (std::isfinite(jumpPower)) jump_ = std::clamp(jumpPower, 0.0, 200.0);
    for (auto* child : character_->children) {
        if (child->className == "Humanoid") {
            model_.setAttribute(child, "WalkSpeed", walk_);
            model_.setAttribute(child, "JumpPower", jump_);
        }
    }
}

void PlayWorld::substep(double seconds, const PlayInput& input) {
    double mx = input.moveX, mz = input.moveZ;
    const double length = std::hypot(mx, mz);
    if (length > 1) { mx /= length; mz /= length; }
    if (length > 0.05) yaw_ = std::atan2(mx, mz);

    // Horizontal movement, one axis at a time so the character slides along walls.
    const auto moveAxis = [&](double dx, double dz) {
        const double x = feet_.x + dx, z = feet_.z + dz;
        double y = feet_.y;
        for (const auto& box : colliders_) {
            if (!overlaps(box, x, y, z)) continue;
            if (!grounded_ || box.max.y - feet_.y > stepHeight) return;
            y = std::max(y, box.max.y);
        }
        for (const auto& box : colliders_) {
            if (overlaps(box, x, y, z)) return; // no headroom to step up
        }
        feet_ = {x, y, z};
    };
    moveAxis(mx * walk_ * seconds, 0);
    moveAxis(0, mz * walk_ * seconds);

    if (input.jump && grounded_) { velocityY_ = jump_; grounded_ = false; }
    velocityY_ = std::max(velocityY_ - gravity * seconds, -maxFallSpeed);
    double next = feet_.y + velocityY_ * seconds;
    grounded_ = false;
    for (const auto& box : colliders_) {
        const bool under = feet_.x + halfWidth > box.min.x + epsilon && feet_.x - halfWidth < box.max.x - epsilon
            && feet_.z + halfWidth > box.min.z + epsilon && feet_.z - halfWidth < box.max.z - epsilon;
        if (!under) continue;
        if (velocityY_ <= 0 && feet_.y >= box.max.y - epsilon && next <= box.max.y) {
            next = box.max.y;
            velocityY_ = 0;
            grounded_ = true;
        } else if (velocityY_ > 0 && feet_.y + height <= box.min.y + epsilon && next + height > box.min.y) {
            next = box.min.y - height;
            velocityY_ = 0;
        }
    }
    feet_.y = next;
    if (feet_.y < fallLimit) respawn();
}

void PlayWorld::step(double seconds, const PlayInput& input) {
    if (!ok() || !std::isfinite(seconds) || !std::isfinite(input.moveX) || !std::isfinite(input.moveZ)) return;
    readScriptChanges();
    double remaining = std::clamp(seconds, 0.0, 0.1);
    while (remaining > 1e-9) {
        const double slice = std::min(remaining, tick);
        substep(slice, input);
        remaining -= slice;
    }
    placeRig();
}

scene::SceneObject* PlayWorld::rootPart() const noexcept {
    for (auto* child : character_->children) {
        if (child->name == "HumanoidRootPart") return child;
    }
    return nullptr;
}

void PlayWorld::readScriptChanges() {
    collectColliders(); // scripts may move, add or remove parts
    // A script that moved the root part has teleported the character.
    if (const auto* root = rootPart()) {
        const auto& p = root->position;
        if (std::fabs(p.x - placed_.x) + std::fabs(p.y - placed_.y) + std::fabs(p.z - placed_.z) > 1e-6) {
            feet_ = {p.x, p.y - rig[0].y, p.z};
            velocityY_ = 0;
        }
    }
    for (auto* child : character_->children) {
        if (child->className != "Humanoid") continue;
        for (const auto& [name, value] : child->attributes) {
            const auto* number = std::get_if<double>(&value);
            if (!number || !std::isfinite(*number)) continue;
            if (name == "WalkSpeed") walk_ = std::clamp(*number, 0.0, 100.0);
            if (name == "JumpPower") jump_ = std::clamp(*number, 0.0, 200.0);
        }
    }
}

void PlayWorld::placeRig() {
    placed_ = {feet_.x, feet_.y + rig[0].y, feet_.z};
    const double degrees = yaw_ * 180 / std::acos(-1.0);
    for (auto* child : character_->children) {
        for (const auto& limb : rig) {
            if (child->name != limb.name) continue;
            model_.setProperty(child, "Position", Vector3Value{feet_.x + limb.x * std::cos(yaw_), feet_.y + limb.y, feet_.z - limb.x * std::sin(yaw_)});
            model_.setProperty(child, "Rotation", Vector3Value{0, degrees, 0});
        }
    }
}

} // namespace nexora::runtime
