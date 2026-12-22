# NEXORA Studio — 23-section documentation-to-code research map

**Reference baseline:** `docs/governing/ROBLOX_STUDIO_COMPLETE_DOCUMENTATION.txt` (23 sections)
**Implementation reviewed:** uploaded NEXORA Studio source snapshot, updated in this package
**Rule:** “Documented” describes public Roblox Studio behavior; the NEXORA code mapping describes our independent implementation. A matching label or UI panel is not proof of equivalent behavior.

## Research method

1. The supplied source tree was unpacked and inspected before changes. Existing C++, Luau, React/Three.js, Android, CMake, workflows, and current status notes were reviewed.
2. The user's documentation and implementation specification were retained under `docs/governing/` and treated as the governing coverage requirements.
3. Public Creator Hub references were cross-checked for DataModel, Instance, script locations/RunContext, services, Script Editor, and access-control behavior.
4. The native model was implemented and tested in isolation; the Luau host was connected to that model and tested. React/Android integration was not assumed to exist just because both codebases are present.
5. Every section below receives an explicit status and a next engineering task. See `docs/governing/TRACEABILITY_MATRIX.csv` for machine-readable progress on core sections.

## Section-by-section mapping

| # | Documentation area | Current NEXORA evidence | Status | Next required implementation / acceptance evidence |
|---|---|---|---|---|
| 01 | Studio interface and window system | Native SDL2/ImGui shell has toolbar/ribbon, Toolbox, 3D Viewport, Explorer, Properties and Output panels. Several ribbon actions are placeholders; panel docking/layout persistence and command routing are not complete. React UI also has its own editor shell. | PROTOTYPE | Define command IDs/action routing; panel docking/layout persistence; keyboard shortcuts and mobile touch workflows. Test every enabled command and panel state restore. |
| 02 | Explorer and the DataModel | `DataModel` root, service hierarchy, stable IDs, parent/child links, search, descendants, full names and class checks. Native Explorer reads Workspace children. React Explorer still reads its own browser-side object array. | PARTIAL | Introduce native↔WebView model bridge or make one runtime own the model on each platform. Test create/rename/reparent/delete/selection synchronization across Explorer, viewport and runtime. |
| 03 | Properties | Native properties for Name, Position, Size, Rotation, Anchored, CanCollide, Transparency, Material, Source and RunContext are represented and validated. Native editor edits model properties. React Properties are not connected to native DataModel. | PARTIAL | Add class metadata and property descriptors, per-class read-only/editability rules, change events, multi-selection and synchronized UI validation. Test invalid values and round-trip UI/model updates. |
| 04 | 3D viewport and spatial mathematics | Native shell renders a static rotating cube and reports Workspace object count; it does not yet render every DataModel part. React/Three.js maintains a separate scene. | PROTOTYPE | Use DataModel transforms to create/update/destroy renderer objects; implement camera navigation, viewport ray picking, selection, move/rotate/scale gizmos, snapping, pivots and coordinate-space tests. |
| 05 | Luau and scripting execution model | Real Luau VM is linked. `Instance.new`, `game:GetService`, a subset of Instance properties/methods, attributes, tags, hierarchy and deletion are tested against the native DataModel. Script Source and RunContext values are stored. | PARTIAL | Implement script discovery and scheduling by Script class, parent/location and RunContext; server/client runtime separation, ModuleScript require/cache, sandbox policy and error/source routing. Test eligible/ineligible script placement and isolation. |
| 06 | Script Editor and debugging | React `.nxs` editor/prototype supports limited starter commands described in `PHASE-1-7-STATUS.md`. It is not wired to the native Luau VM. | PROTOTYPE | Bridge editor source buffers to Luau compiler/VM; add diagnostics, line/column mapping, Output routing, breakpoints/step controls and autocomplete. Test compile/runtime errors with source locations. |
| 07 | DataModel services | Canonical root service registry includes Workspace, Lighting, Players, ReplicatedFirst, ReplicatedStorage, ServerScriptService, ServerStorage, StarterGui, StarterPack, StarterPlayer, SoundService, Teams and TextChatService. `game:GetService` resolves registered service identity. | PARTIAL | Implement service-specific classes, lifecycle, APIs, availability/context checks and property/event behavior. Registry presence alone is not complete service behavior. |
| 08 | Physics | `Anchored` and `CanCollide` are model properties, not a physical simulation. The React preview is not a rigid-body physics engine. | NOT IMPLEMENTED | Add fixed-step simulation, bodies, broadphase/narrowphase collision, constraints, contacts, raycasts and deterministic tests. |
| 09 | Rendering and visual effects | Native OpenGL ES shell initializes a renderer and draws a static sample mesh. React/Three.js offers a separate visual prototype and primitive/material editing. | PROTOTYPE | DataModel-driven geometry/material lifecycle, camera, lighting/shadows, textures, post-process and platform performance profiling. Test render/model consistency and frame budgets. |
| 10 | Terrain Editor | Prior implementation status documents a primitive terrain-tile starter only. No voxel/heightfield terrain authoring pipeline is evidenced. | PROTOTYPE | Terrain data structure, sculpt/paint tools, chunk streaming, serialization and terrain collision. Test edit/save/load and performance. |
| 11 | Character and animation systems | Prior status documents a timeline marker foundation only; full rigs, Humanoid/Animator behavior and persistent keyframe tracks are not evidenced. | PROTOTYPE | Character rig hierarchy, animation clips/keyframes, Animator playback/blending, retargeting and import/export tests. |
| 12 | User interface (GUI) system | React editor UI and native ImGui panels exist, but these are editor UI, not a full in-game GUI object system. | PROTOTYPE | Implement DataModel GUI Instances, layout constraints, input routing, anchors/scaling, z-order and runtime rendering. Test responsive layouts and interactions. |
| 13 | Audio | Prior status notes Web Audio tone preview only. No production asset import, spatial audio graph or mixer is evidenced. | PROTOTYPE | Audio asset lifecycle, emitters/listeners, spatialization, mixer/effects, permissions and playback tests. |
| 14 | Toolbox, Creator Store, and Asset Manager | Local Toolbox-like panel and asset search field are visible; complete online search/import/catalog, asset IDs and dependency tracking are not evidenced. | PROTOTYPE | Asset database, secure import pipeline, metadata, local library, dependency references and content permissions. Test import/resolve/missing asset handling. |
| 15 | Networking, replication, and security | No complete authoritative server/client split, remote messaging or replicated DataModel implementation is present in this milestone. | NOT IMPLEMENTED | Define server authority, client trust boundaries, remote/event serialization, replication ownership, validation and abuse-resistant quotas. Test invalid payloads and authority violations. |
| 16 | Testing and performance diagnostics | CTest smoke tests cover DataModel and Luau APIs. They do not constitute a full interactive Studio test session, profiler or performance diagnostics suite. | PARTIAL | Expand unit/integration/regression suites; editor play sessions, profiler counters, frame/memory instrumentation and repeatable benchmark scenes. |
| 17 | Plugins and extensions | No plugin lifecycle, permission model, extension API or widget registry is evidenced. | NOT IMPLEMENTED | Versioned plugin API, capability permissions, lifecycle isolation, UI extensions, install/update/uninstall and compatibility tests. |
| 18 | Project, save, publish, and collaboration management | Native DataModel has its own versioned text serialization round-trip test. React `.nexora` JSON/localStorage save exists separately per earlier status. They are not unified; APK/AAB publishing/collaboration is not implemented. | PARTIAL | Define a single project format containing DataModel, assets and metadata; recovery/version history, autosave and collaboration. Add corruption/recovery and full project round-trip tests. |
| 19 | High-level technical architecture | Native editor-side DataModel and Luau VM share a common native hierarchy. React UI remains independent; Android WebView/native bridge is not a verified common model connection. | PARTIAL | Make the model boundary explicit and connect React/Android; use change events/transactions and robust lifetime-safe object handles. Test cross-layer consistency. |
| 20 | End-to-end workflows | Existing editor provides some create/edit/preview/save flows, but native DataModel, React script editor, Luau runtime and publishing are not one end-to-end path. | PARTIAL | Acceptance walkthrough: new project → create objects → properties → script → play/test → Output/debug → save/reopen → package/export. Record each step on Android and desktop. |
| 21 | Master feature inventory | The supplied 23-section requirements and acceptance checklist are preserved; this report maps known current coverage. | PARTIAL | Resolve every checklist item to code owner, dependency, tests and status. No item is complete solely because it appears in a panel. |
| 22 | Alphabetical technical glossary | The original terminology/glossary is preserved in the governing source. NEXORA currently implements only a subset of those concepts. | DOCS PRESERVED | Add NEXORA definitions for custom behavior and mark terms that are planned vs implemented. Run a terminology consistency review across UI, APIs and docs. |
| 23 | Official references | Governing source and official reference links are preserved; selected current Creator Hub pages were cross-checked for DataModel, Instance, scripts, services, Script Editor and access control. | PARTIAL | Review version-sensitive pages whenever the corresponding subsystem is implemented; retain retrieval date and acceptance tests for each API dependency. |

## Foundational engineering change in this package

The key code change is not a visual re-skin. The native C++ engine now has an authoritative `DataModel` for the native editor and Luau host:

```text
DataModel (Game)
├── Workspace
├── Lighting
├── Players
├── ReplicatedFirst
├── ReplicatedStorage
├── ServerScriptService
├── ServerStorage
├── StarterGui
├── StarterPack
├── StarterPlayer
├── SoundService
├── Teams
└── TextChatService
```

Objects created by the Luau `Instance.new()` test and the native editor are owned by this same native model. This is a foundation for the documented integrated architecture, not yet a universal source of truth across the separate React/Three.js process/UI.

## Public reference pages used for this review

- Data model hierarchy/source of truth: https://create.roblox.com/docs/projects/data-model
- Instance class and API: https://create.roblox.com/docs/reference/engine/classes/Instance
- Script types, locations and RunContext: https://create.roblox.com/docs/scripting/locations
- Services and `GetService`: https://create.roblox.com/docs/scripting/services
- Script Editor features: https://create.roblox.com/docs/studio/script-editor
- Access control and security: https://create.roblox.com/docs/scripting/security/access-control

## Overall accuracy / completion

No overall percentage is claimed. The requested `>90%` is a target, not an achieved score. The full specification includes far more than the core model and runtime subset tested here. A defensible percentage requires a weighted checklist and passing evidence for each applicable acceptance item across Android and desktop.
