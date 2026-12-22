# NEXORA Studio

NEXORA Studio is an independent Android-first / desktop-extensible editor and engine project. The current source package contains a C++20 native foundation, SDL2/OpenGL ES editor shell, a React + Three.js editor UI, and a Luau runtime integration.

## Governing development specification

Read `docs/governing/README_NEXORA_GOVERNING_SPECIFICATION.txt` and the complete 23-section `docs/governing/ROBLOX_STUDIO_COMPLETE_DOCUMENTATION.txt` before making architectural changes. Treat the existing source tree as the implementation source of truth and these documents as behavioral/coverage requirements. Roblox documentation describes public behavior; NEXORA must implement its own code and must not imply access to Roblox proprietary internals.

## Current verified foundation

- Native `DataModel` / `Instance` hierarchy and canonical service registry.
- Typed property updates, attributes, tags, hierarchy APIs, change listeners and DataModel serialization.
- Luau `Instance.new` and `game:GetService` APIs backed by the native DataModel.
- Automated CTest smoke tests for the DataModel and Luau integration.

See `docs/NEXORA-DATAMODEL-IMPLEMENTATION-REPORT.md` for exact scope, test outcomes, and known gaps. The React editor is not yet synchronized with the native DataModel. RunContext storage does not yet implement script scheduling or Roblox-equivalent server/client execution. A >90% accuracy score has not been verified.

## Build and test

Termux instructions: `docs/BUILD-AND-VERIFY-TERMUX.md`.

Headless native tests:

```bash
cmake -S . -B build-termux -DNEXORA_ENABLE_LUAU=ON -DNEXORA_BUILD_NATIVE_EDITOR=OFF -DCMAKE_BUILD_TYPE=Release
cmake --build build-termux -j2
ctest --test-dir build-termux --output-on-failure
```

React UI:

```bash
cd ui
npm ci
npm run build
```

Native SDL2/OpenGL ES editor shell requires SDL2 and GLESv2 development libraries. A headless test pass is not proof that the native GUI or Android APK builds.
