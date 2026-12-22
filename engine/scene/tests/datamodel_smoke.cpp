#include "nexora/scene/Scene.hpp"

#include <cmath>
#include <iostream>
#include <string>
#include <vector>

using namespace nexora::scene;

int main() {
    DataModel model;
    std::vector<ChangeEvent> events;
    const auto listener = model.subscribe([&](const ChangeEvent& event) { events.push_back(event); });

    auto* workspace = model.getService("Workspace");
    auto* replicated = model.getService("ReplicatedStorage");
    auto* serverScripts = model.getService("ServerScriptService");
    if (!workspace || !replicated || !serverScripts || workspace != model.workspace()) {
        std::cerr << "FAIL: canonical services\n";
        return 1;
    }
    if (model.services().size() < 10 || model.root()->children.size() != model.services().size()) {
        std::cerr << "FAIL: root service hierarchy\n";
        return 1;
    }

    auto* folder = model.createInstance("Folder");
    auto* modelNode = model.createInstance("Model");
    auto* part = model.createInstance("Part");
    auto* script = model.createInstance("Script");
    if (!folder || !modelNode || !part || !script) {
        std::cerr << "FAIL: supported Instance creation\n";
        return 1;
    }
    if (!model.setProperty(folder, "Name", std::string("Buildings")) ||
        !model.setProperty(part, "Name", std::string("TrainingBlock")) ||
        !model.setProperty(part, "Position", Vector3Value{0, 5, 0}) ||
        !model.setProperty(part, "Size", Vector3Value{4, 1, 4}) ||
        !model.setProperty(part, "Anchored", true) ||
        !model.setProperty(part, "Transparency", 0.25) ||
        !model.setProperty(part, "Material", std::string("Neon"))) {
        std::cerr << "FAIL: typed property mutation\n";
        return 1;
    }
    if (model.setProperty(part, "Transparency", 2.0) ||
        model.setProperty(part, "CanCollide", std::string("yes")) ||
        model.setProperty(part, "Size", Vector3Value{-1, 1, 1})) {
        std::cerr << "FAIL: invalid property accepted\n";
        return 1;
    }
    if (!model.setParentInstance(folder, workspace) ||
        !model.setParentInstance(modelNode, folder) ||
        !model.setParentInstance(part, modelNode) ||
        !model.setParentInstance(script, serverScripts)) {
        std::cerr << "FAIL: hierarchy parent mutation\n";
        return 1;
    }
    if (model.setParentInstance(folder, part)) {
        std::cerr << "FAIL: hierarchy cycle accepted\n";
        return 1;
    }
    if (!model.isA(part, "BasePart") || !model.isA(part, "Instance") ||
        !model.isA(script, "LuaSourceContainer") || model.isA(script, "Folder")) {
        std::cerr << "FAIL: class inheritance checks\n";
        return 1;
    }
    if (!model.setAttribute(part, "Health", 100.0) ||
        !model.setAttribute(part, "Label", std::string("A block\twith newline\n")) ||
        !model.addTag(part, "Training") || !model.hasTag(part, "Training")) {
        std::cerr << "FAIL: attributes and tags\n";
        return 1;
    }
    if (model.findFirstChild(workspace, "TrainingBlock", true) != part ||
        model.getDescendants(workspace).size() != 3 ||
        model.getFullName(part) != "Game.Workspace.Buildings.Model.TrainingBlock") {
        std::cerr << "FAIL: hierarchy query methods\n";
        return 1;
    }
    if (events.empty()) {
        std::cerr << "FAIL: change notifications\n";
        return 1;
    }

    const std::string originalId = part->id;
    const std::string encoded = model.serialize();
    DataModel restored;
    std::string error;
    if (!restored.deserialize(encoded, &error)) {
        std::cerr << "FAIL: deserialize: " << error << '\n';
        return 1;
    }
    auto* restoredPart = restored.findById(originalId);
    auto* restoredWorkspace = restored.getService("Workspace");
    if (!restoredPart || restoredPart->name != "TrainingBlock" ||
        restoredPart->parent == nullptr || restoredPart->parent->name != "Model" ||
        restoredPart->position.y != 5.0 || restoredPart->transparency != 0.25 ||
        restored.getDescendants(restoredWorkspace).size() != 3 ||
        !restored.hasTag(restoredPart, "Training")) {
        std::cerr << "FAIL: serialization round-trip\n";
        return 1;
    }
    const auto label = restored.getAttribute(restoredPart, "Label");
    if (!label || !std::holds_alternative<std::string>(*label) ||
        std::get<std::string>(*label) != "A block\twith newline\n") {
        std::cerr << "FAIL: attribute serialization\n";
        return 1;
    }
    if (restored.createInstance("Part")->id == originalId) {
        std::cerr << "FAIL: generated ID collision after restore\n";
        return 1;
    }

    if (!model.destroy(folder) || model.findById(folder->id) != nullptr ||
        model.findById(modelNode->id) != nullptr || model.findById(part->id) != nullptr) {
        std::cerr << "FAIL: recursive destroy\n";
        return 1;
    }
    if (!model.unsubscribe(listener)) {
        std::cerr << "FAIL: listener unsubscribe\n";
        return 1;
    }

    std::cout << "PASS: canonical service registry\n"
              << "PASS: Instance IDs, class hierarchy and parent/child integrity\n"
              << "PASS: typed properties, attributes, tags and change notifications\n"
              << "PASS: versioned DataModel serialization round-trip\n"
              << "PASS: recursive destruction and listener lifecycle\n";
    return 0;
}
