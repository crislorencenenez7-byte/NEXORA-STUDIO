#pragma once

#include "nexora/LuauRuntime.hpp"
#include "nexora/runtime/PlayWorld.hpp"
#include "nexora/scene/Scene.hpp"

#include <memory>

#include <string>
#include <string_view>

namespace nexora::scripting {

// The editor's live world. The UI proposes changes, this DataModel validates and keeps
// them, and every reply is a snapshot read back from it. Scripts run on the same model.
class EditorSession {
public:
    // Records are separated by 0x1E and fields by 0x1F:
    // id, parentId, name, shape, color, position xyz, rotation xyz (degrees), size xyz, className.
    // Parts missing from the list are destroyed. An optional 0x1D is followed by script
    // records: id, parent (service name or part ID), name, class, source.
    // Returns {"objects":[...],"scripts":[...]}.
    std::string sync(std::string_view records);

    // The source may be prefixed with a script ID and 0x1D so that `script` is set.
    // Returns {"ok":bool,"output":"...","objects":[...],"scripts":[...]}.
    std::string run(std::string_view source);

    // Play-test commands, fields separated by 0x1F:
    // "start" | "step", seconds, moveX, moveZ, jump | "tune", walkSpeed, jumpPower | "admin", name | "respawn" | "stop".
    std::string play(std::string_view command);

    // The complete world, including Folders, Models and attributes.
    std::string save();
    // Replaces the world. Returns false and keeps the current one if the data is bad.
    bool load(std::string_view data);

    nexora::scene::DataModel& model() noexcept { return model_; }

private:
    std::string objectsJson() const;
    std::string scriptsJson() const;
    nexora::scene::DataModel model_;
    void startPlayScripts();
    std::unique_ptr<nexora::runtime::PlayWorld> play_;
    std::unique_ptr<LuauRuntime> scripts_; // declared after play_: destroyed first
    std::string playOutput_;
    std::string sentScenery_;
    int outputLines_ = 0;
    int adminCount_ = 0;
    int respawnCount_ = 0;
};

} // namespace nexora::scripting
