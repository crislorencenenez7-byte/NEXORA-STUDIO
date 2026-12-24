#pragma once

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
    // Parts missing from the list are destroyed. Returns {"objects":[...]}.
    std::string sync(std::string_view records);

    // Returns {"ok":bool,"output":"...","objects":[...]}.
    std::string run(std::string_view source);

    // Play-test commands, fields separated by 0x1F:
    // "start" | "step", seconds, moveX, moveZ, jump | "tune", walkSpeed, jumpPower | "stop".
    std::string play(std::string_view command);

    nexora::scene::DataModel& model() noexcept { return model_; }

private:
    std::string objectsJson() const;
    nexora::scene::DataModel model_;
    std::unique_ptr<nexora::runtime::PlayWorld> play_;
};

} // namespace nexora::scripting
