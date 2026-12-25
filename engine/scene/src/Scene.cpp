#include "nexora/scene/Scene.hpp"

#include <algorithm>
#include <cmath>
#include <iomanip>
#include <sstream>
#include <utility>

namespace nexora::scene {
namespace {

bool finiteVector(const Vector3Value& value) {
    return std::isfinite(value.x) && std::isfinite(value.y) && std::isfinite(value.z);
}

std::string encode(std::string_view value) {
    static constexpr char hex[] = "0123456789ABCDEF";
    std::string result;
    result.reserve(value.size());
    for (unsigned char ch : value) {
        if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') ||
            (ch >= '0' && ch <= '9') || ch == '-' || ch == '_' || ch == '.' || ch == '~') {
            result.push_back(static_cast<char>(ch));
        } else {
            result.push_back('%');
            result.push_back(hex[ch >> 4]);
            result.push_back(hex[ch & 0x0F]);
        }
    }
    return result;
}

int fromHex(char ch) {
    if (ch >= '0' && ch <= '9') return ch - '0';
    if (ch >= 'A' && ch <= 'F') return ch - 'A' + 10;
    if (ch >= 'a' && ch <= 'f') return ch - 'a' + 10;
    return -1;
}

bool decode(std::string_view value, std::string& result) {
    result.clear();
    for (std::size_t i = 0; i < value.size(); ++i) {
        if (value[i] != '%') {
            result.push_back(value[i]);
            continue;
        }
        if (i + 2 >= value.size()) return false;
        const int hi = fromHex(value[i + 1]);
        const int lo = fromHex(value[i + 2]);
        if (hi < 0 || lo < 0) return false;
        result.push_back(static_cast<char>((hi << 4) | lo));
        i += 2;
    }
    return true;
}

std::vector<std::string> splitTabs(std::string_view line) {
    std::vector<std::string> fields;
    std::size_t start = 0;
    while (true) {
        const auto tab = line.find('\t', start);
        if (tab == std::string_view::npos) {
            fields.emplace_back(line.substr(start));
            break;
        }
        fields.emplace_back(line.substr(start, tab - start));
        start = tab + 1;
    }
    return fields;
}

bool parseDouble(const std::string& text, double& value) {
    try {
        std::size_t used = 0;
        value = std::stod(text, &used);
        return used == text.size() && std::isfinite(value);
    } catch (...) {
        return false;
    }
}

bool parseBool(const std::string& text, bool& value) {
    if (text == "1") { value = true; return true; }
    if (text == "0") { value = false; return true; }
    return false;
}

std::string valueType(const PropertyValue& value) {
    if (std::holds_alternative<bool>(value)) return "b";
    if (std::holds_alternative<std::int64_t>(value)) return "i";
    if (std::holds_alternative<double>(value)) return "d";
    if (std::holds_alternative<std::string>(value)) return "s";
    return "v";
}

std::string valueText(const PropertyValue& value) {
    if (const auto* v = std::get_if<bool>(&value)) return *v ? "1" : "0";
    if (const auto* v = std::get_if<std::int64_t>(&value)) return std::to_string(*v);
    if (const auto* v = std::get_if<double>(&value)) {
        std::ostringstream out;
        out << std::setprecision(17) << *v;
        return out.str();
    }
    if (const auto* v = std::get_if<std::string>(&value)) return encode(*v);
    const auto& v = std::get<Vector3Value>(value);
    std::ostringstream out;
    out << std::setprecision(17) << v.x << ',' << v.y << ',' << v.z;
    return out.str();
}

bool parsePropertyValue(const std::string& type, const std::string& raw, PropertyValue& value) {
    if (type == "b") {
        bool parsed = false;
        if (!parseBool(raw, parsed)) return false;
        value = parsed;
        return true;
    }
    if (type == "i") {
        try {
            std::size_t used = 0;
            auto parsed = std::stoll(raw, &used);
            if (used != raw.size()) return false;
            value = static_cast<std::int64_t>(parsed);
            return true;
        } catch (...) { return false; }
    }
    if (type == "d") {
        double parsed = 0;
        if (!parseDouble(raw, parsed)) return false;
        value = parsed;
        return true;
    }
    if (type == "s") {
        std::string parsed;
        if (!decode(raw, parsed)) return false;
        value = std::move(parsed);
        return true;
    }
    if (type == "v") {
        const auto first = raw.find(',');
        const auto second = first == std::string::npos ? first : raw.find(',', first + 1);
        if (first == std::string::npos || second == std::string::npos) return false;
        Vector3Value parsed;
        if (!parseDouble(raw.substr(0, first), parsed.x) ||
            !parseDouble(raw.substr(first + 1, second - first - 1), parsed.y) ||
            !parseDouble(raw.substr(second + 1), parsed.z)) return false;
        value = parsed;
        return true;
    }
    return false;
}

} // namespace

DataModel::DataModel() {
    root_ = std::make_unique<SceneObject>();
    root_->id = "nexora-root";
    root_->className = "DataModel";
    root_->name = "Game";
    byId_.emplace(root_->id, root_.get());
    initializeServices();
}

DataModel::~DataModel() = default;

void DataModel::initializeServices() {
    static const char* serviceNames[] = {
        "Workspace", "Lighting", "Players", "ReplicatedFirst", "ReplicatedStorage",
        "ServerScriptService", "ServerStorage", "StarterGui", "StarterPack",
        "StarterPlayer", "SoundService", "Teams", "TextChatService"
    };
    for (const char* name : serviceNames) {
        auto service = std::make_unique<SceneObject>();
        service->id = std::string("service:") + name;
        service->className = name;
        service->name = name;
        service->isService = true;
        service->parent = root_.get();
        SceneObject* raw = service.get();
        root_->children.push_back(raw);
        objects_.push_back(std::move(service));
        byId_.emplace(raw->id, raw);
        services_.emplace(name, raw);
    }
    // Permanent containers inside StarterPlayer.
    for (const char* name : {"StarterPlayerScripts", "StarterCharacterScripts"}) {
        auto service = std::make_unique<SceneObject>();
        service->id = std::string("service:") + name;
        service->className = name;
        service->name = name;
        service->isService = true;
        service->parent = services_.at("StarterPlayer");
        SceneObject* raw = service.get();
        raw->parent->children.push_back(raw);
        objects_.push_back(std::move(service));
        byId_.emplace(raw->id, raw);
        services_.emplace(name, raw);
    }
}

SceneObject* DataModel::root() noexcept { return root_.get(); }
const SceneObject* DataModel::root() const noexcept { return root_.get(); }
SceneObject* DataModel::workspace() noexcept { return getService("Workspace"); }
const SceneObject* DataModel::workspace() const noexcept { return getService("Workspace"); }

SceneObject* DataModel::getService(std::string_view serviceName) noexcept {
    const auto it = services_.find(std::string(serviceName));
    return it == services_.end() ? nullptr : it->second;
}

const SceneObject* DataModel::getService(std::string_view serviceName) const noexcept {
    const auto it = services_.find(std::string(serviceName));
    return it == services_.end() ? nullptr : it->second;
}

std::vector<SceneObject*> DataModel::services() const {
    return root_ ? root_->children : std::vector<SceneObject*>{};
}

SceneObject* DataModel::createInstanceWithId(const std::string& className, const std::string& id) {
    static const std::set<std::string> supported = {
        "Part", "Folder", "Model", "Script", "LocalScript", "ModuleScript", "SpawnLocation", "Humanoid"
    };
    if (!supported.contains(className) || id.empty() || byId_.contains(id)) return nullptr;

    auto object = std::make_unique<SceneObject>();
    object->id = id;
    object->className = className;
    object->name = className;
    object->source = (className == "ModuleScript") ? "local module = {}\n\nreturn module" : "";
    SceneObject* raw = object.get();
    objects_.push_back(std::move(object));
    byId_.emplace(id, raw);
    constexpr std::string_view generatedPrefix = "nexora-instance-";
    if (id.rfind(generatedPrefix, 0) == 0) {
        try {
            const auto parsed = std::stoull(id.substr(generatedPrefix.size()));
            nextInstanceId_ = std::max(nextInstanceId_, static_cast<std::uint64_t>(parsed + 1));
        } catch (...) {
            // A non-numeric suffix is still a valid stable ID; generated IDs remain monotonic.
        }
    }
    emit({ChangeKind::Created, raw->id, {}});
    return raw;
}

SceneObject* DataModel::createInstance(const std::string& className) {
    const auto id = std::string("nexora-instance-") + std::to_string(nextInstanceId_++);
    return createInstanceWithId(className, id);
}

SceneObject* DataModel::findById(std::string_view id) noexcept {
    const auto it = byId_.find(std::string(id));
    return it == byId_.end() || it->second->destroyed ? nullptr : it->second;
}

const SceneObject* DataModel::findById(std::string_view id) const noexcept {
    const auto it = byId_.find(std::string(id));
    return it == byId_.end() || it->second->destroyed ? nullptr : it->second;
}

SceneObject* DataModel::findHandle(std::string_view id) noexcept {
    const auto it = byId_.find(std::string(id));
    return it == byId_.end() ? nullptr : it->second;
}

bool DataModel::owns(const SceneObject* instance) const noexcept {
    if (!instance) return false;
    if (instance == root_.get()) return true;
    const auto it = byId_.find(instance->id);
    return it != byId_.end() && it->second == instance;
}

bool DataModel::setParent(SceneObject* instance, SceneObject* parent) {
    if (!instance || instance->isService || instance->className == "DataModel" || instance->destroyed) return false;
    if (parent && parent->destroyed) return false;
    if (instance == parent) return false;
    for (SceneObject* ancestor = parent; ancestor; ancestor = ancestor->parent) {
        if (ancestor == instance) return false;
    }

    if (instance->parent) {
        auto& siblings = instance->parent->children;
        siblings.erase(std::remove(siblings.begin(), siblings.end(), instance), siblings.end());
    }
    instance->parent = parent;
    if (parent) parent->children.push_back(instance);
    return true;
}

bool DataModel::setParentInstance(SceneObject* instance, SceneObject* parent) {
    if (!owns(instance) || (parent && !owns(parent))) return false;
    if (instance->parent == parent) return true;
    if (!DataModel::setParent(instance, parent)) return false;
    emit({ChangeKind::ParentChanged, instance->id, parent ? parent->id : std::string{}});
    return true;
}

bool DataModel::destroy(SceneObject* instance) {
    if (!owns(instance) || instance == root_.get() || instance->isService || instance->destroyed) return false;
    const auto descendants = getDescendants(instance);
    for (auto it = descendants.rbegin(); it != descendants.rend(); ++it) {
        SceneObject* child = *it;
        if (!child->destroyed) {
            child->destroyed = true;
            emit({ChangeKind::Destroyed, child->id, {}});
        }
    }
    if (instance->parent) {
        auto& siblings = instance->parent->children;
        siblings.erase(std::remove(siblings.begin(), siblings.end(), instance), siblings.end());
    }
    instance->parent = nullptr;
    instance->destroyed = true;
    emit({ChangeKind::Destroyed, instance->id, {}});
    return true;
}

bool DataModel::clearAllChildren(SceneObject* instance) {
    if (!owns(instance) || instance->destroyed) return false;
    const auto children = instance->children;
    for (SceneObject* child : children) {
        if (child && !child->isService && !child->destroyed) destroy(child);
    }
    return true;
}

void DataModel::destroyUnparented() {
    std::vector<SceneObject*> orphans;
    for (const auto& item : objects_) {
        if (!item->destroyed && !item->isService && item.get() != root() && !item->parent) orphans.push_back(item.get());
    }
    for (auto* item : orphans) destroy(item);
}

void DataModel::purgeDestroyed() {
    for (const auto& item : objects_) {
        if (item->destroyed) byId_.erase(item->id);
    }
    // One pass: erasing one at a time is quadratic when a script made thousands.
    std::erase_if(objects_, [](const auto& item) { return item->destroyed; });
}

bool DataModel::setProperty(SceneObject* instance, std::string_view property, const PropertyValue& value) {
    if (!owns(instance) || instance->destroyed) return false;
    const std::string key(property);
    bool valid = false;

    if (key == "Name") {
        if (const auto* text = std::get_if<std::string>(&value); text && !text->empty()) {
            instance->name = *text;
            valid = true;
        }
    } else if (key == "Position" || key == "Size" || key == "Rotation") {
        if (const auto* vector = std::get_if<Vector3Value>(&value); vector && finiteVector(*vector)) {
            if (key == "Position") instance->position = *vector;
            else if (key == "Size" && vector->x >= 0 && vector->y >= 0 && vector->z >= 0) instance->size = *vector;
            else if (key == "Rotation") instance->rotation = *vector;
            else return false;
            valid = true;
        }
    } else if (key == "Anchored" || key == "CanCollide") {
        if (const auto* boolean = std::get_if<bool>(&value)) {
            if (key == "Anchored") instance->anchored = *boolean;
            else instance->canCollide = *boolean;
            valid = true;
        }
    } else if (key == "Transparency") {
        if (const auto* number = std::get_if<double>(&value); number && std::isfinite(*number) && *number >= 0 && *number <= 1) {
            instance->transparency = *number;
            valid = true;
        }
    } else if (key == "Material") {
        static const std::set<std::string> materials = {"Plastic", "Wood", "Metal", "Grass", "Concrete", "Neon"};
        if (const auto* text = std::get_if<std::string>(&value); text && materials.contains(*text)) {
            instance->material = *text;
            valid = true;
        }
    } else if (key == "Color") {
        if (const auto* text = std::get_if<std::string>(&value); text && text->size() == 7 && (*text)[0] == '#'
            && text->find_first_not_of("0123456789abcdefABCDEF", 1) == std::string::npos) {
            instance->color = *text;
            valid = true;
        }
    } else if (key == "Shape") {
        if (const auto* text = std::get_if<std::string>(&value); text && (*text == "Block" || *text == "Ball" || *text == "Cylinder")) {
            instance->shape = *text;
            valid = true;
        }
    } else if (key == "Source") {
        if (const auto* text = std::get_if<std::string>(&value)) {
            if (instance->className == "Script" || instance->className == "LocalScript" || instance->className == "ModuleScript") {
                instance->source = *text;
                valid = true;
            }
        }
    } else if (key == "RunContext") {
        if (const auto* text = std::get_if<std::string>(&value)) {
            if (instance->className == "Script" && (*text == "Legacy" || *text == "Server" || *text == "Client" || *text == "Plugin")) {
                instance->runContext = *text;
                valid = true;
            }
        }
    }
    if (valid) emit({ChangeKind::PropertyChanged, instance->id, key});
    return valid;
}

std::optional<PropertyValue> DataModel::getProperty(const SceneObject* instance, std::string_view property) const {
    if (!owns(instance) || instance->destroyed) return std::nullopt;
    const std::string key(property);
    if (key == "Name") return instance->name;
    if (key == "ClassName") return instance->className;
    if (key == "UniqueId") return instance->id;
    if (key == "Position") return instance->position;
    if (key == "Size") return instance->size;
    if (key == "Rotation") return instance->rotation;
    if (key == "Color") return instance->color;
    if (key == "Shape") return instance->shape;
    if (key == "Anchored") return instance->anchored;
    if (key == "CanCollide") return instance->canCollide;
    if (key == "Transparency") return instance->transparency;
    if (key == "Material") return instance->material;
    if (key == "Source" && (instance->className == "Script" || instance->className == "LocalScript" || instance->className == "ModuleScript")) return instance->source;
    if (key == "RunContext" && instance->className == "Script") return instance->runContext;
    return std::nullopt;
}

bool DataModel::setAttribute(SceneObject* instance, std::string name, PropertyValue value) {
    if (!owns(instance) || instance->destroyed || name.empty()) return false;
    if (const auto* d = std::get_if<double>(&value); d && !std::isfinite(*d)) return false;
    if (const auto* v = std::get_if<Vector3Value>(&value); v && !finiteVector(*v)) return false;
    instance->attributes.insert_or_assign(name, std::move(value));
    emit({ChangeKind::AttributeChanged, instance->id, name});
    return true;
}

std::optional<PropertyValue> DataModel::getAttribute(const SceneObject* instance, std::string_view name) const {
    if (!owns(instance) || instance->destroyed) return std::nullopt;
    const auto it = instance->attributes.find(std::string(name));
    return it == instance->attributes.end() ? std::nullopt : std::optional<PropertyValue>(it->second);
}

bool DataModel::removeAttribute(SceneObject* instance, std::string_view name) {
    if (!owns(instance) || instance->destroyed) return false;
    const auto erased = instance->attributes.erase(std::string(name));
    if (erased) emit({ChangeKind::AttributeChanged, instance->id, std::string(name)});
    return erased != 0;
}

bool DataModel::addTag(SceneObject* instance, std::string tag) {
    if (!owns(instance) || instance->destroyed || tag.empty()) return false;
    const bool inserted = instance->tags.insert(std::move(tag)).second;
    if (inserted) emit({ChangeKind::TagChanged, instance->id, {}});
    return inserted;
}

bool DataModel::removeTag(SceneObject* instance, std::string_view tag) {
    if (!owns(instance) || instance->destroyed) return false;
    const bool removed = instance->tags.erase(std::string(tag)) != 0;
    if (removed) emit({ChangeKind::TagChanged, instance->id, {}});
    return removed;
}

bool DataModel::hasTag(const SceneObject* instance, std::string_view tag) const {
    return owns(instance) && !instance->destroyed && instance->tags.contains(std::string(tag));
}

SceneObject* DataModel::findFirstChild(const SceneObject* instance, std::string_view name, bool recursive) const {
    if (!owns(instance) || instance->destroyed) return nullptr;
    for (SceneObject* child : instance->children) {
        if (child && !child->destroyed && child->name == name) return child;
    }
    if (recursive) {
        for (SceneObject* child : instance->children) {
            if (child && !child->destroyed) {
                if (auto* found = findFirstChild(child, name, true)) return found;
            }
        }
    }
    return nullptr;
}

std::vector<SceneObject*> DataModel::getDescendants(const SceneObject* instance) const {
    std::vector<SceneObject*> result;
    if (!owns(instance) || instance->destroyed) return result;
    std::vector<SceneObject*> stack(instance->children.rbegin(), instance->children.rend());
    while (!stack.empty()) {
        SceneObject* current = stack.back();
        stack.pop_back();
        if (!current || current->destroyed) continue;
        result.push_back(current);
        for (auto it = current->children.rbegin(); it != current->children.rend(); ++it) stack.push_back(*it);
    }
    return result;
}

std::string DataModel::getFullName(const SceneObject* instance) const {
    if (!owns(instance) || instance->destroyed) return {};
    std::vector<std::string> names;
    for (auto* current = instance; current; current = current->parent) names.push_back(current->name);
    std::string result;
    for (auto it = names.rbegin(); it != names.rend(); ++it) {
        if (!result.empty()) result += '.';
        result += *it;
    }
    return result;
}

bool DataModel::isA(const SceneObject* instance, std::string_view className) const {
    if (!owns(instance) || instance->destroyed) return false;
    const std::string& current = instance->className;
    if (current == className || className == "Instance") return true;
    if (current == "SpawnLocation" && (className == "Part" || className == "BasePart" || className == "PVInstance")) return true;
    if ((current == "Part") && (className == "BasePart" || className == "PVInstance")) return true;
    if ((current == "Model") && className == "PVInstance") return true;
    if ((current == "Script" || current == "LocalScript") &&
        (className == "BaseScript" || className == "LuaSourceContainer")) return true;
    if ((current == "Script" || current == "LocalScript" || current == "ModuleScript") &&
        className == "LuaSourceContainer") return true;
    return false;
}

DataModel::ListenerId DataModel::subscribe(ChangeCallback callback) {
    if (!callback) return 0;
    const auto id = nextListenerId_++;
    listeners_.emplace_back(id, std::move(callback));
    return id;
}

bool DataModel::unsubscribe(ListenerId listenerId) {
    const auto oldSize = listeners_.size();
    listeners_.erase(std::remove_if(listeners_.begin(), listeners_.end(), [listenerId](const auto& item) {
        return item.first == listenerId;
    }), listeners_.end());
    return listeners_.size() != oldSize;
}

void DataModel::emit(ChangeEvent event) {
    const auto snapshot = listeners_;
    for (const auto& [id, callback] : snapshot) {
        (void)id;
        if (callback) callback(event);
    }
}

std::string DataModel::serialize() const {
    std::ostringstream out;
    out << "NEXORA-DATAMODEL\t1\n";
    for (const auto& holder : objects_) {
        const SceneObject& item = *holder;
        if (item.destroyed) continue;
        const std::string parentId = item.parent ? item.parent->id : "";
        out << "I\t" << encode(item.id) << '\t' << encode(item.className) << '\t'
            << encode(item.name) << '\t' << encode(parentId) << '\t'
            << std::setprecision(17) << item.position.x << '\t' << item.position.y << '\t' << item.position.z << '\t'
            << item.size.x << '\t' << item.size.y << '\t' << item.size.z << '\t'
            << item.rotation.x << '\t' << item.rotation.y << '\t' << item.rotation.z << '\t'
            << (item.anchored ? 1 : 0) << '\t' << (item.canCollide ? 1 : 0) << '\t'
            << item.transparency << '\t' << encode(item.material) << '\t'
            << encode(item.runContext) << '\t' << encode(item.source) << '\n';
        if (item.className == "Part" || item.className == "SpawnLocation") {
            out << "V\t" << encode(item.id) << '\t' << encode(item.color) << '\t' << encode(item.shape) << '\n';
        }
        for (const auto& [name, value] : item.attributes) {
            out << "A\t" << encode(item.id) << '\t' << encode(name) << '\t'
                << valueType(value) << '\t' << valueText(value) << '\n';
        }
        for (const auto& tag : item.tags) out << "T\t" << encode(item.id) << '\t' << encode(tag) << '\n';
    }
    return out.str();
}

bool DataModel::deserialize(std::string_view data, std::string* error) {
    auto fail = [error](const std::string& message) {
        if (error) *error = message;
        return false;
    };
    DataModel candidate;
    std::vector<std::pair<SceneObject*, std::string>> parents;
    std::vector<std::vector<std::string>> attributes;
    std::vector<std::vector<std::string>> tags;
    std::vector<std::vector<std::string>> visuals;
    std::size_t lineStart = 0;
    bool headerSeen = false;

    while (lineStart <= data.size()) {
        const auto lineEnd = data.find('\n', lineStart);
        const auto line = data.substr(lineStart, lineEnd == std::string_view::npos ? data.size() - lineStart : lineEnd - lineStart);
        lineStart = lineEnd == std::string_view::npos ? data.size() + 1 : lineEnd + 1;
        if (line.empty()) continue;
        const auto fields = splitTabs(line);
        if (!headerSeen) {
            if (fields.size() != 2 || fields[0] != "NEXORA-DATAMODEL" || fields[1] != "1") return fail("Unsupported DataModel format/version");
            headerSeen = true;
            continue;
        }
        if (fields[0] == "I") {
            if (fields.size() != 20) return fail("Malformed Instance record");
            std::string id, className, name, parentId, material, runContext, source;
            if (!decode(fields[1], id) || !decode(fields[2], className) || !decode(fields[3], name) ||
                !decode(fields[4], parentId) || !decode(fields[17], material) ||
                !decode(fields[18], runContext) || !decode(fields[19], source)) return fail("Invalid encoded Instance field");
            SceneObject* item = nullptr;
            if (id.rfind("service:", 0) == 0) {
                item = candidate.getService(className);
                if (!item || item->id != id || item->name != name) return fail("Unknown or mismatched service record");
            } else {
                item = candidate.createInstanceWithId(className, id);
                if (!item) return fail("Unsupported class or duplicate Instance ID: " + id);
                item->name = name;
                item->material = material;
                item->runContext = runContext;
                item->source = source;
            }
            if (!parseDouble(fields[5], item->position.x) || !parseDouble(fields[6], item->position.y) ||
                !parseDouble(fields[7], item->position.z) || !parseDouble(fields[8], item->size.x) ||
                !parseDouble(fields[9], item->size.y) || !parseDouble(fields[10], item->size.z) ||
                !parseDouble(fields[11], item->rotation.x) || !parseDouble(fields[12], item->rotation.y) ||
                !parseDouble(fields[13], item->rotation.z) || !parseBool(fields[14], item->anchored) ||
                !parseBool(fields[15], item->canCollide) || !parseDouble(fields[16], item->transparency)) return fail("Invalid Instance property value");
            if (item->transparency < 0 || item->transparency > 1 || item->size.x < 0 || item->size.y < 0 || item->size.z < 0) return fail("Instance property out of range");
            if (item->isService) {
                if (!parentId.empty() && parentId != item->parent->id) return fail("Service must keep its place");
            } else {
                parents.emplace_back(item, parentId);
            }
        } else if (fields[0] == "A" && fields.size() == 5) {
            attributes.push_back(fields);
        } else if (fields[0] == "V" && fields.size() == 4) {
            visuals.push_back(fields);
        } else if (fields[0] == "T" && fields.size() == 3) {
            tags.push_back(fields);
        } else {
            return fail("Unknown or malformed DataModel record");
        }
    }
    if (!headerSeen) return fail("Missing DataModel header");

    for (const auto& [item, parentId] : parents) {
        SceneObject* parent = parentId.empty() ? nullptr : candidate.findById(parentId);
        if (!parent && !parentId.empty()) return fail("Missing parent Instance: " + parentId);
        if (!candidate.setParentInstance(item, parent)) return fail("Invalid hierarchy or parent cycle");
    }
    for (const auto& fields : attributes) {
        std::string id, name;
        PropertyValue value;
        if (!decode(fields[1], id) || !decode(fields[2], name) || !parsePropertyValue(fields[3], fields[4], value)) return fail("Invalid attribute record");
        SceneObject* item = candidate.findById(id);
        if (!item || !candidate.setAttribute(item, name, std::move(value))) return fail("Attribute references missing Instance");
    }
    for (const auto& fields : visuals) {
        std::string id, color, shape;
        if (!decode(fields[1], id) || !decode(fields[2], color) || !decode(fields[3], shape)) return fail("Invalid appearance record");
        SceneObject* item = candidate.findById(id);
        if (!item || !candidate.setProperty(item, "Color", color) || !candidate.setProperty(item, "Shape", shape)) return fail("Invalid appearance value");
    }
    for (const auto& fields : tags) {
        std::string id, tag;
        if (!decode(fields[1], id) || !decode(fields[2], tag)) return fail("Invalid tag record");
        SceneObject* item = candidate.findById(id);
        if (!item || !candidate.addTag(item, tag)) return fail("Tag references missing Instance");
    }
    swapState(candidate);
    emit({ChangeKind::Reset, root_->id, {}});
    if (error) error->clear();
    return true;
}

void DataModel::swapState(DataModel& other) noexcept {
    root_.swap(other.root_);
    objects_.swap(other.objects_);
    byId_.swap(other.byId_);
    services_.swap(other.services_);
    // IDs stay monotonic so a reload never hands out an already used one.
    nextInstanceId_ = std::max(nextInstanceId_, other.nextInstanceId_);
    ++generation_;
}

} // namespace nexora::scene
