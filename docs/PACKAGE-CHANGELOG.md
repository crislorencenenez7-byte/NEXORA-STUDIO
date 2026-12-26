# Package changelog — 23 December 2026

## 1.10.0

- Bigger Output and Properties panels.
- Engine support for admin events and respawn; a player menu (Resume, Respawn, Leave) used by NEXORA Releases.
- Play Mode updates meshes in place when scripts move parts.

## 1.9.1

- UI size button: Normal, Small (default) or Tiny, for the whole editor. Play Mode stays full size.

## 1.9.0

- Publish, update and unpublish games on NEXORA Releases with a username and password.
- Navy and gold theme; ribbon shows only working tabs.
- Fixed: Run output was hidden on phones.

## 1.8.0

- The whole engine world is saved, so Folders, Models and attributes survive reopening.
- Project panel: save a copy to a file, open a project file, and up to 8 restore points.
- A save that cannot be read is kept aside and not overwritten.
- Script limits: Instances, name and source length, script count and time per frame.
- The updater only installs APKs named NEXORA-Studio-*.

## 1.7.1

- One Workspace node in the Explorer holds the parts (including the Baseplate) and Workspace scripts.
- Removed the separate "In <part>" and "Workspace scripts" sections.

## 1.7.0

- Scripts are engine Instances under real services or Parts, with create, rename, move, delete and undo.
- Scripts run in Play Mode: Script (Workspace, ServerScriptService) and LocalScript (StarterPlayerScripts, StarterCharacterScripts), with wait/task.wait, require, script and script.Parent.
- Fixed: new scripts were a single comment; Color and Shape read as nil; scripts read stale workspace values.
- Limitations: no events (such as Touched), no client/server separation, no autocomplete yet.

## 1.6.0

- Baseplate template with SpawnLocation, grid and axes; New Baseplate button (Undo restores the previous world).
- Fullscreen Play Mode with a character (Humanoid, HumanoidRootPart, six body parts), movement, jump, third-person camera, falling and respawn, all simulated in C++ on a copy of the world.
- Compact phone layout with Toolbox and Output toggles.
- Loading screen driven by real checks, with error and Retry.
- Limitations: parts are static (no falling or pushing); rotated, ball and cylinder parts collide as boxes; no animation, joints or scripts during Play.

## 1.5.0

- The editor world now lives in a persistent native C++ DataModel. Edits are validated and stored by the engine; scripts run on the same world and their Parts appear in the Explorer and viewport.
- Added Color and Shape to Part.
- Limitations: Undo history and project autosave are still kept by the UI. Only Parts are shown; Folders, Models and script objects are not saved with the project.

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
