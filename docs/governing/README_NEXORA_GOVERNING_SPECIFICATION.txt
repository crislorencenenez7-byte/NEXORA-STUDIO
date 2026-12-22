NEXORA STUDIO — GOVERNING SPECIFICATION & IMPLEMENTATION PLAN
==============================================================

GOAL
----
Build NEXORA Studio to greater than 90% alignment with the documented
public behavior, feature inventory, terminology, and workflows in the
included Roblox Studio reference.

The >90% value is a TARGET, not a verified current score or guarantee.
It can only be claimed after applicable requirements pass documented tests.

GOVERNING SOURCE
----------------
ROBLOX_STUDIO_COMPLETE_DOCUMENTATION.txt is the primary governing
specification. Follow its 23 sections, terminology, feature inventory,
dependencies, and end-to-end workflows. Do not treat it as mere inspiration.

Distinguish:
[DOCUMENTED] publicly documented behavior
[CONCEPTUAL] explanatory architecture model
[VERSION-SENSITIVE] behavior requiring current documentation verification
[NEXORA-DECISION] an implementation choice made for NEXORA

Do not invent Roblox private internals, proprietary algorithms, serialization
formats, or undocumented architecture. Use current official Creator docs
to verify version-sensitive details. Adapt behavior into NEXORA's own code.

CORE RULES
----------
1. One authoritative NEXORA DataModel is the source of truth.
2. Explorer, Properties, viewport, scripts, runtime and serialization use it.
3. UI state and renderer objects are projections, never competing databases.
4. Instance identity, class, parent/children, properties, attributes, tags,
   lifecycle and validation must be explicit.
5. Services are engine-managed objects with defined responsibilities.
6. Renderer and physics state derive from DataModel changes.
7. Property edits and transforms mutate the same Instance.
8. Use the actual Luau VM; never simulate Luau execution with JavaScript.
9. Script/LocalScript/ModuleScript behavior accounts for type, location,
   RunContext, and server/client context.
10. Editor-time and runtime systems are distinct but integrated.
11. Keep Android-first support and a path to desktop.
12. No feature is complete without acceptance tests.

REPOSITORY BASELINE REVIEWED
----------------------------
Repository: crislorencenenez7-byte/NEXORA-STUDIO
Branch: main
Files reviewed: CMakeLists.txt, src/main.cpp, ui/src/App.tsx, ui/package.json

Observed gaps in that snapshot:
- Native editor stores simple Part objects in a vector, not a complete
  Instance/DataModel hierarchy.
- NEXORA_ENABLE_LUAU defaults OFF in CMake.
- React UI keeps separate scene/script state and localStorage persistence.
  This must be reconciled with the authoritative engine model.
- Visible React object types are limited to Cube, Sphere and Cylinder.
- Some native editor controls are placeholders; UI presence is not proof
  of implemented behavior.

TARGET ARCHITECTURE
-------------------
EDITOR SHELL
- Ribbon/tabs, menus, dockable panels, context menus, shortcuts.
- Explorer, Properties, 3D Viewport, Script Editor, Output, Command Bar.
- Toolbox, Asset Manager, Terrain Editor, Animation Editor.

AUTHORITATIVE DATAMODEL
- Instance base class, class metadata, stable IDs, names, hierarchy.
- Typed properties, attributes, tags, service registry and lifecycle.
- Validation, transactions, change notifications and undo/redo.
- Versioned serialization and integrity checks.

ENGINE/RUNTIME
- Scene/render data derived from DataModel.
- Camera, picking, transforms, materials, lighting and effects.
- Physics bodies, assemblies, constraints, collisions and raycasts.
- Luau VM, scheduler, signals, engine API bindings and diagnostics.
- Server/client contexts, remotes, replication and validation.
- GUI, audio, character, animation and terrain systems.

PROJECT/CONTENT
- Project/place format, save/load, autosave, backup and recovery.
- Asset references, import pipeline, permissions and packages.
- Multiple places, version history and collaboration foundations.
- Publish/export adapters with explicit capability boundaries.

IMPLEMENTATION ROADMAP
----------------------
PHASE 0 — Audit and requirements lock
Inventory repository modules, build paths and existing changes. Map all
23 source sections and feature inventory rows to code or planned modules.
Classify gaps, version-sensitive behavior and platform limitations.
Exit: every requirement has a traceability row.

PHASE 1 — DataModel foundation (highest priority)
Implement Instance, class metadata, stable IDs, parent/children, services,
typed properties, attributes, tags, validation, transactions and change
events. Add serialization round-trip and malformed-file tests.
Exit: Explorer and tests use the same authoritative model.

PHASE 2 — Editor integration
Bind Explorer and Properties to DataModel. Bind viewport selection and
transforms to DataModel. Implement rename, delete, duplicate, reparent,
grouping, multi-selection and undo/redo. Define stable React/native bridge.
Exit: one edit is reflected in Explorer, Properties, viewport and saved data.

PHASE 3 — 3D viewport and modeling
Implement camera orbit/pan/zoom/focus, raycast selection, transform gizmos,
world/local modes, pivots, snapping, grid, axes and selection bounds.
Exit: viewport operations update real DataModel transforms and are undoable.

PHASE 4 — Luau runtime
Integrate real Luau VM in intended builds. Implement Script, LocalScript,
ModuleScript, source storage, execution eligibility, RunContext, module
loading, scheduler integration, engine API bindings and Output diagnostics.
Exit: real Luau can use the authoritative DataModel through defined APIs.

PHASE 5 — Core engine systems
Implement physics, assemblies, constraints, collisions, raycasts, rendering,
materials, lighting, input, scheduling, character and animation foundations.
Exit: repeatable unit, integration and interactive tests pass.

PHASE 6 — Networking and security
Implement server authority, client/server isolation, remotes, replication,
ownership rules and payload validation. Reject invalid or unauthorized input.
Exit: multi-client and negative security tests pass.

PHASE 7 — Specialized systems
Implement Terrain Editor, GUI authoring/runtime, Animation Editor, audio,
Toolbox, Asset Manager, importer, asset references and permission checks.
Exit: each has authoring UI, runtime integration and tests.

PHASE 8 — Testing, diagnostics and plugins
Implement Test/Run sessions, multi-client tests, device/network simulation,
Output, debugger, breakpoints, call stack, profiling and plugin API controls.
Exit: repeatable test suites and diagnostics are available.

PHASE 9 — Project lifecycle
Implement save vs publish distinction, schema versioning, backups, recovery,
version notes/history/restore, multiple places and collaboration foundations.
Exit: project round-trip, recovery and version restore tests pass.

ACCEPTANCE POLICY
-----------------
A button, panel or mock preview does not count as a working feature.
Each feature needs relevant unit, integration, UI/model, serialization,
runtime, negative/security, and platform tests.

Report test status honestly:
PASS = actually executed and passed
FAIL = actually executed and failed
NOT RUN = not executed
BLOCKED = could not execute due to a dependency/environment issue

Do not claim builds or tests succeeded unless their output was observed.

TRACEABILITY AND SCORING
------------------------
Use TRACEABILITY_MATRIX.csv to map source sections to NEXORA modules,
acceptance evidence, status, test ID and platform coverage. Add exact
official documentation URLs and repository file paths as implementation
progresses.

Verified alignment score =
  passed applicable requirements / total applicable requirements * 100

Do not count placeholders, untested features or disconnected UI as passed.
Explain any non-applicable requirement rather than silently excluding it.
Only claim >90% after the applicable matrix is verified above 90%.

DEFINITION OF DONE
------------------
- All applicable source feature inventory items have a status.
- Implemented items have reproducible acceptance evidence.
- DataModel is the single source of truth across editor and runtime.
- Luau is actual Luau and is integrated with engine APIs.
- Save/load preserves project state.
- Networking/security boundaries are tested.
- Android-first workflow is verified; desktop is tested where supported.
- Version-sensitive behavior has current official references.
- Measured applicable alignment is greater than 90%.

DEVELOPMENT WORK RULES
----------------------
- Preserve main branch unless the user requests otherwise.
- Avoid destructive git commands; never use git add -A.
- Inspect files before editing and preserve unrelated user changes.
- Prefer complete copy-pasteable Termux commands.
- Back up important files before risky edits.
- Do not copy proprietary Roblox source code.
- Document NEXORA-specific deviations from public behavior.
