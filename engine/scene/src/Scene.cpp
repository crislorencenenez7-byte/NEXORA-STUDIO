#include "nexora/scene/Scene.hpp"

#include <utility>

namespace nexora::scene {

Scene::Scene()
    : workspace_(std::make_unique<SceneObject>()) {
    workspace_->className = "Workspace";
    workspace_->name = "Workspace";
}

Scene::~Scene() = default;

SceneObject* Scene::workspace() noexcept {
    return workspace_.get();
}

SceneObject* Scene::createObject(const std::string& className) {
    if (className != "Part" &&
        className != "Folder" &&
        className != "Model") {
        return nullptr;
    }

    auto object = std::make_unique<SceneObject>();
    object->className = className;
    object->name = className;

    SceneObject* result = object.get();
    objects_.push_back(std::move(object));
    return result;
}

bool Scene::setParent(SceneObject* object, SceneObject* parent) {
    if (!object || object->className == "Workspace" || object->destroyed) {
        return false;
    }

    if (parent && parent->destroyed) {
        return false;
    }

    if (object == parent) {
        return false;
    }

    for (SceneObject* ancestor = parent; ancestor; ancestor = ancestor->parent) {
        if (ancestor == object) {
            return false;
        }
    }

    if (object->parent) {
        auto& siblings = object->parent->children;
        for (auto it = siblings.begin(); it != siblings.end(); ++it) {
            if (*it == object) {
                siblings.erase(it);
                break;
            }
        }
    }

    object->parent = parent;

    if (parent) {
        parent->children.push_back(object);
    }

    return true;
}

} // namespace nexora::scene
