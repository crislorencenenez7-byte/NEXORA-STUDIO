# NEXORA Studio — implementation report

**Implementation snapshot:** 22 December 2026
**CMake project version:** 1.3.0
**Reference specification:** `docs/governing/ROBLOX_STUDIO_COMPLETE_DOCUMENTATION.txt` and `docs/governing/README_NEXORA_GOVERNING_SPECIFICATION.txt`

## Executive summary

This update strengthens the native engine foundation by introducing a shared native `DataModel`/`Instance` hierarchy, canonical service registry, typed properties, attributes, tags, hierarchy operations, change notifications, and versioned DataModel serialization. The native editor shell and Luau host have been adapted to use this model. The real Luau VM now exposes a tested subset of the Instance/service API against the same native model.

This is **not** a complete Roblox Studio-equivalent application. It is a verified foundation milestone. The React/Three.js editor still owns its own `SceneObject[]` and browser storage; it is not yet connected to the native DataModel over a bridge. Consequently, single-source-of-truth integration across every UI and runtime surface remains incomplete.

## Implemented in this update

### Native DataModel and Instances

Files:
- `engine/scene/include/nexora/scene/Scene.hpp`
- `engine/scene/src/Scene.cpp`
- `engine/scene/tests/datamodel_smoke.cpp`

Implemented:
- A root `DataModel` object named `Game` and a canonical service registry.
- Services currently registered: `Workspace`, `Lighting`, `Players`, `ReplicatedFirst`, `ReplicatedStorage`, `ServerScriptService`, `ServerStorage`, `StarterGui`, `StarterPack`, `StarterPlayer`, `SoundService`, `Teams`, and `TextChatService`.
- `Instance` compatibility alias and a basic class hierarchy for `Instance`, `Folder`, `Model`, `BasePart`, `Part`, `Script`, `LocalScript`, and `ModuleScript`.
- Stable instance IDs, ownership checks, parent/child relationships, cycle prevention, `FindFirstChild`, recursive search, descendants, full names, and class checks (`IsA`).
- Typed property storage/validation for the currently modeled property set: `Name`, `Position`, `Size`, `Rotation`, `Anchored`, `CanCollide`, `Transparency`, `Material`, `Source`, and `RunContext`.
- Attributes, tags, change listeners, recursive destruction, and child clearing.
- Versioned `NEXORA-DATAMODEL` text serialization and round-trip deserialization. This is a native model serialization format; it is not Roblox `.rbxl`/`.rbxlx` and is not yet the React `.nexora` project archive.

### Native editor shell

File: `src/main.cpp`

- Replaced the native editor's independent `std::vector<Part>` object store with a `DataModel` instance.
- Part creation/deletion and native Properties edits now mutate the DataModel.
- Native Explorer reads the Workspace hierarchy from the DataModel.
- This does not yet connect React/Three.js state to the native model, and the native renderer still needs full scene-geometry synchronization and camera/selection work.

### Luau runtime

Files:
- `engine/luau/include/nexora/LuauRuntime.hpp`
- `engine/luau/src/LuauRuntime.cpp`
- `engine/luau/tests/runtime_smoke.cpp`
- `engine/luau/CMakeLists.txt`

- Luau `Instance.new` creates objects in the shared native DataModel.
- `game:GetService()` resolves services from the DataModel registry.
- The tested subset includes properties, `Parent`, `FindFirstChild`, `GetChildren`, `IsA`, attributes, tags, descendants, full names, and destruction.
- `Source` and a basic `RunContext` string are represented for script instances.
- Luau FetchContent is pinned to commit `81279f6ab3f750229ce8d6fdda7826cc0e97447b` rather than a moving `master` branch.

**Not implemented by this milestone:** automatic script discovery/scheduling; execution eligibility based on type + parent + RunContext; separate server/client environments; replication; ModuleScript require caching; full Roblox API compatibility; Script Editor-to-native-VM bridge; complete sandbox/permission policy. A `RunContext` property being storable/readable does not mean the runtime currently enforces Roblox execution semantics.

### Build structure

- C++20 is required for the scene/DataModel library.
- The native DataModel tests can be built without SDL2 using `NEXORA_BUILD_NATIVE_EDITOR=OFF`.
- Luau is enabled by default with `NEXORA_ENABLE_LUAU=ON`.
- SDL2/OpenGL ES dependencies are only required when building the native editor shell.

## Verification results

Verification was performed in the supplied Linux build environment against the extracted source snapshot; it was **not** a build on the user's Android phone.

| Check | Result | Evidence / limitation |
|---|---|---|
| `nexora_datamodel_smoke` | PASS | Service registry, hierarchy, typed properties, attributes, tags, change notifications, serialization round trip, recursive destruction. |
| `nexora_luau_smoke` | PASS | Actual Luau VM executes service and Instance API smoke tests against the shared native DataModel. |
| CTest | PASS | 2/2 tests passed in the completed Linux headless build. |
| Fresh clean rebuild from staged package copy | NOT COMPLETE | CMake configure succeeded; full Luau dependency compilation reached the execution time limit before the target completed. This is not a compile failure result. |
| Native SDL2/OpenGL ES application configure | BLOCKED in verification container | CMake could not find `sdl2` development package. This is an environment dependency blocker, not a reported source compile failure. |
| React UI `npm ci` / build | NOT VERIFIED | `npm ci` timed out in the environment; subsequent build could not find Vite and Node type definitions because dependencies were incomplete. |
| Android APK/AAB | NOT RUN | No Android SDK/NDK build was performed in this verification environment. |
| Termux build on device | NOT RUN | Must be run on the target Android/Termux installation. |

Reproduce the verified headless tests with:

```bash
cmake -S . -B build-termux \
  -DNEXORA_ENABLE_LUAU=ON \
  -DNEXORA_BUILD_NATIVE_EDITOR=OFF \
  -DCMAKE_BUILD_TYPE=Release
cmake --build build-termux -j2
ctest --test-dir build-termux --output-on-failure
```

## Documentation alignment and remaining work

| Documentation area | Current state |
|---|---|
| Explorer / DataModel | Partial: native model and native Explorer use the same Workspace hierarchy; React remains separate. |
| Properties | Partial: native Properties edits are validated through DataModel; class-complete property metadata and React bridge remain. |
| Luau / services | Partial: actual Luau VM and tested Instance/service subset; scheduler, script placement rules, client/server and replication are absent. |
| 3D viewport / spatial math | Prototype: existing React viewport and native rendering remain separate; selection raycasting, camera, transforms and scene synchronization need expansion. |
| Physics / rendering / terrain | Prototype or not implemented per `PHASE-1-7-STATUS.md`; no full rigid-body engine or full terrain system. |
| Script Editor / debugging | Prototype in React; it is not yet wired to this native Luau VM, with full diagnostics/debugger/source mapping. |
| Networking / security | Not implemented as a client/server replication architecture. |
| Asset management / plugins / publishing / collaboration | Not implemented as complete production systems. |

The complete 23-section governing source and original acceptance checklist are preserved under `docs/governing/`. The updated machine-readable progress matrix is `docs/governing/TRACEABILITY_MATRIX.csv`.

## Accuracy statement

The target of **more than 90% alignment** remains a project goal, not a measured result. The documentation describes a broad integrated development environment. This update covers a foundational subset only; no honest overall percentage can be assigned without implementing and testing the remaining acceptance requirements.

## Official reference pages consulted

- Data model: https://create.roblox.com/docs/projects/data-model
- Instance API: https://create.roblox.com/docs/reference/engine/classes/Instance
- Script locations and RunContext: https://create.roblox.com/docs/scripting/locations
- Services: https://create.roblox.com/docs/scripting/services
- Script Editor: https://create.roblox.com/docs/studio/script-editor
- Access control: https://create.roblox.com/docs/scripting/security/access-control

These pages are used as public behavior references only. NEXORA is an independent implementation and does not contain Roblox proprietary Studio or engine source code.
