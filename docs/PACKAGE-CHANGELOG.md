# Package changelog — 23 December 2026

## 1.4.1

- Fixed Undo removing objects from a reopened project.
- Fixed the 3D viewport staying empty until a tool or selection changed.
- Fixed Undo after duplicating from an Explorer row, and the empty Undo step after a transform drag.

## 1.4.0

- Added a Run button to the script editor. In the Android app, scripts run in the native Luau VM and print/error lines appear in Output.
- Added script time (1 second), memory (64 MB) and output limits.
- Fixed stale script handles after a DataModel reload and script globals; added native tests.
- Limitation: each run uses a fresh native DataModel. Script-created Instances do not appear in the viewport yet.

## 22 December 2026

- Replaced native editor's independent Part vector with `nexora::scene::DataModel` usage for core object operations.
- Added DataModel/Instance hierarchy, canonical services, property validation, attributes, tags, events, hierarchy queries, destruction and serialization.
- Added DataModel smoke tests.
- Connected the Luau VM's Instance creation and GetService path to the shared native DataModel; expanded and tested the supported Instance API subset.
- Pinned the Luau FetchContent dependency to a fixed source commit.
- Added the optional native-editor CMake switch so the native DataModel/Luau checks can be built headlessly without SDL2.
- Added Termux build/test script, build notes, implementation report, 23-section gap map, and updated traceability matrix.
- Preserved the user's supplied complete governing documentation and acceptance package.

See `NEXORA-DATAMODEL-IMPLEMENTATION-REPORT.md` for exact evidence, known limitations and unverified builds.
