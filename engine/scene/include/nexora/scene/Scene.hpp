#pragma once

#include <cstdint>
#include <functional>
#include <map>
#include <memory>
#include <optional>
#include <set>
#include <string>
#include <string_view>
#include <unordered_map>
#include <variant>
#include <vector>

namespace nexora::scene {

struct Vector3Value {
    double x = 0.0;
    double y = 0.0;
    double z = 0.0;
};

using PropertyValue = std::variant<bool, std::int64_t, double, std::string, Vector3Value>;

struct SceneObject {
    std::string id;
    std::string className = "Part";
    std::string name = "Part";

    Vector3Value position{0, 0, 0};
    Vector3Value size{4, 1, 2};
    Vector3Value rotation{0, 0, 0};
    std::string color = "#a3a2a5"; // #rrggbb
    std::string shape = "Block";   // Block, Ball or Cylinder

    bool anchored = false;
    bool canCollide = true;
    double transparency = 0.0;
    std::string material = "Plastic";
    std::string source;
    std::string runContext = "Legacy";

    std::map<std::string, PropertyValue> attributes;
    std::set<std::string> tags;

    SceneObject* parent = nullptr;
    std::vector<SceneObject*> children;
    bool isService = false;
    bool destroyed = false;
};

using Instance = SceneObject;

enum class ChangeKind {
    Created,
    PropertyChanged,
    ParentChanged,
    AttributeChanged,
    TagChanged,
    Destroyed,
    Reset
};

struct ChangeEvent {
    ChangeKind kind = ChangeKind::Reset;
    std::string instanceId;
    std::string member;
};

// DataModel is the authoritative object hierarchy for the native NEXORA engine.
// Scene remains an alias for source compatibility with the existing Luau host.
class DataModel {
public:
    using ChangeCallback = std::function<void(const ChangeEvent&)>;
    using ListenerId = std::uint64_t;

    DataModel();
    ~DataModel();

    DataModel(const DataModel&) = delete;
    DataModel& operator=(const DataModel&) = delete;

    SceneObject* root() noexcept;
    const SceneObject* root() const noexcept;
    SceneObject* workspace() noexcept;
    const SceneObject* workspace() const noexcept;

    SceneObject* getService(std::string_view serviceName) noexcept;
    const SceneObject* getService(std::string_view serviceName) const noexcept;
    std::vector<SceneObject*> services() const;

    SceneObject* createInstance(const std::string& className);
    // For hosts that own their IDs. Fails if the ID is in use.
    SceneObject* createInstanceAs(const std::string& className, const std::string& id) { return createInstanceWithId(className, id); }
    // Frees destroyed Instances. Call only while no script VM or caller holds pointers to them.
    void purgeDestroyed();
    void destroyUnparented();
    // Includes destroyed Instances that still hold memory.
    std::size_t instanceCount() const noexcept { return objects_.size(); }
    SceneObject* createObject(const std::string& className) { return createInstance(className); }
    // Changes every time deserialize() replaces the hierarchy.
    std::uint64_t generation() const noexcept { return generation_; }
    // Lookup for script handles; unlike findById it also returns destroyed Instances.
    SceneObject* findHandle(std::string_view id) noexcept;

    SceneObject* findById(std::string_view id) noexcept;
    const SceneObject* findById(std::string_view id) const noexcept;

    bool setParentInstance(SceneObject* instance, SceneObject* parent);
    bool destroy(SceneObject* instance);
    bool clearAllChildren(SceneObject* instance);

    bool setProperty(SceneObject* instance, std::string_view property, const PropertyValue& value);
    std::optional<PropertyValue> getProperty(const SceneObject* instance, std::string_view property) const;
    bool setAttribute(SceneObject* instance, std::string name, PropertyValue value);
    std::optional<PropertyValue> getAttribute(const SceneObject* instance, std::string_view name) const;
    bool removeAttribute(SceneObject* instance, std::string_view name);
    bool addTag(SceneObject* instance, std::string tag);
    bool removeTag(SceneObject* instance, std::string_view tag);
    bool hasTag(const SceneObject* instance, std::string_view tag) const;

    SceneObject* findFirstChild(const SceneObject* instance, std::string_view name, bool recursive = false) const;
    std::vector<SceneObject*> getDescendants(const SceneObject* instance) const;
    std::string getFullName(const SceneObject* instance) const;
    bool isA(const SceneObject* instance, std::string_view className) const;

    ListenerId subscribe(ChangeCallback callback);
    bool unsubscribe(ListenerId listenerId);

    std::string serialize() const;
    bool deserialize(std::string_view data, std::string* error = nullptr);

    // Structural guard retained for older engine call sites. Prefer setParentInstance
    // so the DataModel can validate ownership and publish a change event.
    static bool setParent(SceneObject* instance, SceneObject* parent);

private:
    SceneObject* createInstanceWithId(const std::string& className, const std::string& id);
    bool owns(const SceneObject* instance) const noexcept;
    void emit(ChangeEvent event);
    void initializeServices();
    void swapState(DataModel& other) noexcept;

    std::unique_ptr<SceneObject> root_;
    std::vector<std::unique_ptr<SceneObject>> objects_;
    std::unordered_map<std::string, SceneObject*> byId_;
    std::unordered_map<std::string, SceneObject*> services_;
    std::vector<std::pair<ListenerId, ChangeCallback>> listeners_;
    ListenerId nextListenerId_ = 1;
    std::uint64_t nextInstanceId_ = 1;
    std::uint64_t generation_ = 0;
};

using Scene = DataModel;

} // namespace nexora::scene
