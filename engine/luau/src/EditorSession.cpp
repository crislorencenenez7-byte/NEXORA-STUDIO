#include "nexora/EditorSession.hpp"
#include "nexora/ScriptRunner.hpp"

#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <set>
#include <vector>

namespace nexora::scripting {
namespace {

using nexora::scene::SceneObject;
using nexora::scene::Vector3Value;

constexpr std::size_t maxParts = 2000;


std::vector<std::string> split(std::string_view text, char separator) {
    std::vector<std::string> parts;
    std::size_t start = 0;
    while (start <= text.size()) {
        const auto end = text.find(separator, start);
        const auto stop = end == std::string_view::npos ? text.size() : end;
        parts.emplace_back(text.substr(start, stop - start));
        start = stop + 1;
    }
    return parts;
}

std::string quote(std::string_view text) {
    std::string out = "\"";
    for (const char c : text) {
        if (c == '"' || c == '\\') { out += '\\'; out += c; }
        else if (static_cast<unsigned char>(c) < 0x20) {
            char escaped[8];
            std::snprintf(escaped, sizeof(escaped), "\\u%04x", c);
            out += escaped;
        } else out += c;
    }
    return out + '"';
}

std::string triple(const Vector3Value& v) {
    char buffer[96];
    std::snprintf(buffer, sizeof(buffer), "[%.17g,%.17g,%.17g]", v.x, v.y, v.z);
    return buffer;
}

Vector3Value vectorFrom(const std::vector<std::string>& fields, std::size_t first) {
    return {std::strtod(fields[first].c_str(), nullptr), std::strtod(fields[first + 1].c_str(), nullptr),
            std::strtod(fields[first + 2].c_str(), nullptr)};
}

std::vector<SceneObject*> parts(const nexora::scene::DataModel& model) {
    std::vector<SceneObject*> result;
    for (auto* item : model.getDescendants(model.workspace())) {
        if (!item->destroyed && model.isA(item, "BasePart")) result.push_back(item);
    }
    return result;
}

bool isScript(const SceneObject* item) {
    return item->className == "Script" || item->className == "LocalScript" || item->className == "ModuleScript";
}

std::vector<SceneObject*> scripts(const nexora::scene::DataModel& model) {
    std::vector<SceneObject*> result;
    for (auto* item : model.getDescendants(model.root())) {
        if (!item->destroyed && isScript(item) && item->parent
            && (item->parent->isService || model.isA(item->parent, "BasePart"))) result.push_back(item);
    }
    return result;
}

} // namespace

std::string EditorSession::objectsJson() const {
    std::string out = "[";
    for (const auto* item : parts(model_)) {
        const SceneObject* parent = item->parent;
        while (parent && !model_.isA(parent, "BasePart") && !parent->isService) parent = parent->parent;
        const std::string parentId = parent && model_.isA(parent, "BasePart") ? parent->id : "workspace";
        if (out.size() > 1) out += ',';
        out += "{\"id\":" + quote(item->id) + ",\"parentId\":" + quote(parentId) + ",\"name\":" + quote(item->name)
            + ",\"shape\":" + quote(item->shape) + ",\"color\":" + quote(item->color)
            + ",\"position\":" + triple(item->position) + ",\"rotation\":" + triple(item->rotation)
            + ",\"size\":" + triple(item->size) + ",\"className\":" + quote(item->className) + "}";
    }
    return out + "]";
}

std::string EditorSession::scriptsJson() const {
    std::string out = "[";
    for (const auto* item : scripts(model_)) {
        if (out.size() > 1) out += ',';
        out += "{\"id\":" + quote(item->id) + ",\"parentId\":" + quote(item->parent->isService ? item->parent->name : item->parent->id)
            + ",\"name\":" + quote(item->name) + ",\"kind\":" + quote(item->className) + ",\"source\":" + quote(item->source) + "}";
    }
    return out + "]";
}

std::string EditorSession::sync(std::string_view payload) {
    model_.purgeDestroyed(); // lets Undo bring back a deleted ID

    const auto split_at = payload.find('\x1d');
    const std::string_view records = payload.substr(0, split_at);
    std::set<std::string> wanted;
    std::vector<std::pair<SceneObject*, std::string>> parents;
    for (const auto& record : split(records, '\x1e')) {
        const auto fields = split(record, '\x1f');
        if (fields.size() != 15 || fields[0].empty()) continue;
        const std::string className = fields[14] == "SpawnLocation" ? "SpawnLocation" : "Part";
        SceneObject* item = model_.findById(fields[0]);
        if (!item) item = model_.createInstanceAs(className, fields[0]);
        if (!item || !model_.isA(item, "BasePart")) continue;
        wanted.insert(item->id);
        parents.emplace_back(item, fields[1]);
        model_.setProperty(item, "Name", fields[2]);
        model_.setProperty(item, "Shape", fields[3]);
        model_.setProperty(item, "Color", fields[4]);
        model_.setProperty(item, "Position", vectorFrom(fields, 5));
        model_.setProperty(item, "Rotation", vectorFrom(fields, 8));
        auto size = vectorFrom(fields, 11);
        size = {std::fabs(size.x), std::fabs(size.y), std::fabs(size.z)};
        model_.setProperty(item, "Size", size);
    }

    for (const auto& [item, parentId] : parents) {
        SceneObject* current = item->parent;
        // Keep a Folder or Model that already sits between the part and its parent part.
        while (current && !model_.isA(current, "BasePart") && !current->isService) current = current->parent;
        SceneObject* parent = parentId == "workspace" ? nullptr : model_.findById(parentId);
        const bool inWorkspace = current && (current == model_.workspace() || model_.isA(current, "BasePart"));
        if (inWorkspace && current == (parent ? parent : model_.workspace())) continue;
        if (!model_.setParentInstance(item, parent ? parent : model_.workspace())) {
            model_.setParentInstance(item, model_.workspace());
        }
    }

    if (split_at != std::string_view::npos) {
        std::set<std::string> keep;
        for (const auto& record : split(payload.substr(split_at + 1), '\x1e')) {
            const auto fields = split(record, '\x1f');
            if (fields.size() != 5 || fields[0].empty()) continue;
            if (fields[3] != "Script" && fields[3] != "LocalScript" && fields[3] != "ModuleScript") continue;
            SceneObject* item = model_.findById(fields[0]);
            if (!item) item = model_.createInstanceAs(fields[3], fields[0]);
            if (!item || !isScript(item)) continue;
            SceneObject* parent = model_.getService(fields[1]);
            if (!parent) parent = model_.findById(fields[1]);
            if (!parent || !(parent->isService || model_.isA(parent, "BasePart"))) continue;
            model_.setProperty(item, "Name", fields[2]);
            model_.setProperty(item, "Source", fields[4]);
            model_.setParentInstance(item, parent);
            keep.insert(item->id);
        }
        for (auto* item : scripts(model_)) {
            if (!keep.contains(item->id)) model_.destroy(item);
        }
    }

    for (auto* item : parts(model_)) {
        if (!item->destroyed && !wanted.contains(item->id)) model_.destroy(item);
    }
    return "{\"objects\":" + objectsJson() + ",\"scripts\":" + scriptsJson() + "}";
}

std::string EditorSession::run(std::string_view payload) {
    model_.purgeDestroyed();
    const auto split_at = payload.find('\x1d');
    const std::string_view source = split_at == std::string_view::npos ? payload : payload.substr(split_at + 1);
    SceneObject* self = split_at == std::string_view::npos ? nullptr : model_.findById(payload.substr(0, split_at));
    const std::string before = model_.serialize();
    RunResult result = runScript(model_, source, self);
    if (parts(model_).size() > maxParts) {
        std::string error;
        model_.deserialize(before, &error);
        result.ok = false;
        result.output += "NEXORA: more than 2000 parts; the script's changes were undone.\n";
    }
    return std::string("{\"ok\":") + (result.ok ? "true" : "false") + ",\"output\":" + quote(result.output)
        + ",\"objects\":" + objectsJson() + ",\"scripts\":" + scriptsJson() + "}";
}

void EditorSession::startPlayScripts() {
    auto& world = play_->model();
    scripts_ = std::make_unique<LuauRuntime>(ScriptContext::Server, world, [this](std::string_view message) {
        if (message.rfind("[NEXORA Luau]", 0) == 0 || message.rfind("[NEXORA] Created ", 0) == 0) return;
        if (++outputLines_ > 50) return;
        playOutput_ += message.substr(0, 1000);
        playOutput_ += '\n';
    });
    if (!scripts_->loadNexoraServices("return {}")) return;
    scripts_->setTimeLimit(std::chrono::milliseconds(250));

    std::vector<SceneObject*> server, client;
    for (auto* item : scripts(world)) {
        const auto inside = [item](const SceneObject* ancestor) {
            for (auto* p = item->parent; p; p = p->parent) if (p == ancestor) return true;
            return false;
        };
        if (item->className == "Script" && (inside(world.workspace()) || inside(world.getService("ServerScriptService")))) server.push_back(item);
        if (item->className == "LocalScript") {
            if (item->parent == world.getService("StarterCharacterScripts")) {
                world.setParentInstance(item, play_->character());
                client.push_back(item);
            } else if (item->parent == world.getService("StarterPlayerScripts")) {
                client.push_back(item);
            }
        }
    }
    outputLines_ = 0;
    for (auto* item : server) scripts_->startScript(item);
    for (auto* item : client) scripts_->startScript(item);
    scripts_->advance(0);
}

std::string EditorSession::save() {
    // Instances a script created but never parented are not part of the project.
    model_.purgeDestroyed();
    model_.destroyUnparented();
    model_.purgeDestroyed();
    return model_.serialize();
}

bool EditorSession::load(std::string_view data) {
    if (data.size() > 4 * 1024 * 1024) return false;
    std::string error;
    return model_.deserialize(std::string(data), &error);
}

std::string EditorSession::play(std::string_view command) {
    const auto fields = split(command, '\x1f');
    const auto number = [&](std::size_t index) {
        return index < fields.size() ? std::strtod(fields[index].c_str(), nullptr) : 0.0;
    };
    if (fields[0] == "stop") {
        scripts_.reset();
        play_.reset();
        return "{\"ok\":true}";
    }
    if (fields[0] == "start") {
        scripts_.reset();
        play_ = std::make_unique<nexora::runtime::PlayWorld>(model_.serialize());
        playOutput_.clear();
        sentScenery_.clear();
        if (play_->ok()) startPlayScripts();
    }
    if (!play_ || !play_->ok()) return "{\"ok\":false}";
    if (fields[0] == "step") {
        const double seconds = number(1) > 0 && number(1) < 0.1 ? number(1) : 0.1;
        outputLines_ = 0;
        if (scripts_) scripts_->advance(seconds);
        if (parts(play_->model()).size() > maxParts) {
            scripts_.reset();
            playOutput_ += "NEXORA: more than 2000 parts; scripts stopped.\n";
        }
        play_->step(number(1), {number(2), number(3), number(4) != 0});
    }
    if (fields[0] == "tune") play_->tune(number(1), number(2));
    // Events from outside the game. Scripts read them as attributes of workspace.
    if (fields[0] == "admin" && fields.size() > 1 && fields[1].size() <= 20) {
        auto& target = play_->model();
        target.setAttribute(target.workspace(), "AdminEvent", fields[1]);
        target.setAttribute(target.workspace(), "AdminEventId", static_cast<double>(++adminCount_));
    }
    if (fields[0] == "respawn") {
        play_->respawn();
        auto& target = play_->model();
        target.setAttribute(target.workspace(), "RespawnId", static_cast<double>(++respawnCount_));
    }

    auto& world = play_->model();
    const auto describe = [](const SceneObject* item) {
        char transparency[32];
        std::snprintf(transparency, sizeof(transparency), "%.3g", item->transparency);
        return "{\"id\":" + quote(item->id) + ",\"name\":" + quote(item->name) + ",\"className\":" + quote(item->className)
            + ",\"shape\":" + quote(item->shape) + ",\"color\":" + quote(item->color)
            + ",\"position\":" + triple(item->position) + ",\"rotation\":" + triple(item->rotation)
            + ",\"size\":" + triple(item->size) + ",\"transparency\":" + transparency + "}";
    };
    std::string character;
    for (const auto* item : play_->character()->children) {
        if (!character.empty()) character += ',';
        character += describe(item);
    }
    char state[192];
    std::snprintf(state, sizeof(state), "\"grounded\":%s,\"respawns\":%d,\"walkSpeed\":%.17g,\"jumpPower\":%.17g",
                  play_->grounded() ? "true" : "false", play_->respawns(), play_->walkSpeed(), play_->jumpPower());
    std::string out = std::string("{\"ok\":true,") + state + ",\"root\":" + quote(play_->character()->id)
        + ",\"feet\":" + triple(play_->feet()) + ",\"character\":[" + character + "]";
    std::string scenery;
    for (const auto* item : parts(world)) {
        if (item->parent == play_->character()) continue;
        if (!scenery.empty()) scenery += ',';
        scenery += describe(item);
    }
    // The world is only resent when something in it changed.
    if (fields[0] == "start" || scenery != sentScenery_) {
        out += ",\"world\":[" + scenery + "]";
        sentScenery_ = std::move(scenery);
    }
    out += ",\"output\":" + quote(playOutput_);
    playOutput_.clear();
    return out + "}";
}

} // namespace nexora::scripting
