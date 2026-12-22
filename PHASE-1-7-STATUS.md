# NEXORA Studio Phase 1–7 implementation status

This package is a source-based integrated foundation, not a claim that every advanced engine subsystem is production complete.

## Phase 1 — Editor foundation
- Existing Explorer, Properties, selection and transform gizmos retained.
- History actions now store resulting scene snapshots for add/delete/duplicate/rename/property changes.
- Transform drag stores its starting and final snapshots.

## Phase 2 — Assets, materials, terrain
- Built-in cube, sphere and cylinder insertion.
- Selected-object color editing updates the Three.js material.
- Terrain panel creates a primitive terrain-tile starter; sculpting/heightmaps are not implemented.
- Material preset selector is currently a UI metadata prototype; only color is applied.

## Phase 3 — NEXORA Script Editor
- `.nxs` editor panel and restricted starter interpreter support `print("text")`, `scene.count()`, and `help()`.
- Full lexer/parser/type checker/compiler/runtime is not implemented.

## Phase 4 — Playtest and physics
- Existing play preview retained; gravity setting UI added.
- A real rigid-body physics engine, collision solver and fixed-step simulation are not implemented.

## Phase 5 — Animation and audio
- Timeline frame control and keyframe marker event foundation added.
- Web Audio tone preview is functional where Web Audio is supported.
- Persistent animation tracks, imported audio assets and mixer are not implemented.

## Phase 6 — AI and visual scripting
- Offline rule-based assistant prototype added; no remote AI model or API key is embedded.
- Node list prototype added; graph connections and execution are not implemented.

## Phase 7 — Android export and publishing
- `.nexora` project JSON archive and scene JSON download actions added; localStorage autosave/restore included.
- Android game APK/AAB compilation and publishing are not implemented by the editor. Use a separate game runtime project and Android build toolchain.

## Build
Run `cd ui && npm ci && npm run build`.
For the Android wrapper, copy the generated `ui/dist` into `android/app/src/main/assets/www` before building the APK.

## 2026-12-22 — Native DataModel and Luau integration update

The native C++ foundation has advanced beyond the earlier UI-only prototype:
- A `DataModel` root, canonical service registry, `Instance` hierarchy, typed property validation, attributes, tags, hierarchy queries, change listeners, and versioned native serialization are implemented in `engine/scene/`.
- The native editor's object creation, deletion, Explorer listing, and native Properties edits now use that DataModel.
- The Luau VM creates Instances in the same native model and resolves `game:GetService()` from its service registry. A basic tested Instance API is exposed.
- CTest verification: `nexora_datamodel_smoke` and `nexora_luau_smoke` both PASS (2/2) in the Linux headless build.

Still incomplete: React/Three.js continues to maintain independent state; no native↔WebView DataModel bridge exists. Script scheduling and type/location/RunContext eligibility, separate server/client simulation, replication, full physics, complete viewport picking/transforms, and production publishing remain incomplete. The full React build and native SDL2 GUI were not verified in this environment. See `docs/NEXORA-DATAMODEL-IMPLEMENTATION-REPORT.md`.
