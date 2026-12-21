#pragma once

#include <memory>
#include <string>
#include <vector>

namespace nexora::scene {

struct Vector3Value {
    double x = 0.0;
    double y = 0.0;
    double z = 0.0;
};

struct SceneObject {
    std::string className = "Part";
    std::string name = "Part";

    Vector3Value position{0, 0, 0};
    Vector3Value size{4, 1, 2};
    Vector3Value rotation{0, 0, 0};

    bool anchored = false;
    bool canCollide = true;
    double transparency = 0.0;
    std::string material = "Plastic";

    SceneObject* parent = nullptr;
    std::vector<SceneObject*> children;
    bool destroyed = false;
};

class Scene {
public:
    Scene();
    ~Scene();

    Scene(const Scene&) = delete;
    Scene& operator=(const Scene&) = delete;

    SceneObject* workspace() noexcept;

    SceneObject* createObject(const std::string& className);

    static bool setParent(SceneObject* object, SceneObject* parent);

private:
    std::unique_ptr<SceneObject> workspace_;
    std::vector<std::unique_ptr<SceneObject>> objects_;
};

} // namespace nexora::scene
