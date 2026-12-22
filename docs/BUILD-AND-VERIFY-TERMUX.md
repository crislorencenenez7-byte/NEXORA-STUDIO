# Build and verify NEXORA Studio in Termux

Run from the extracted NEXORA Studio project root. These commands build the DataModel and Luau smoke tests first; they do not claim to produce an Android APK.

## 1. Check tools

```bash
pkg update -y
pkg install cmake clang make git pkg-config -y
command -v cmake
command -v clang++
command -v git
```

## 2. Configure and build the headless engine/runtime tests

```bash
cd ~/NEXORA-STUDIO || exit 1
cmake -S . -B build-termux \
  -DNEXORA_ENABLE_LUAU=ON \
  -DNEXORA_BUILD_NATIVE_EDITOR=OFF \
  -DCMAKE_BUILD_TYPE=Release || exit 1
cmake --build build-termux -j2 || exit 1
ctest --test-dir build-termux --output-on-failure || exit 1
```

The first configure may need an internet connection because CMake fetches the pinned Luau source commit. The DataModel-only target can also be built without fetching Luau by setting `-DNEXORA_ENABLE_LUAU=OFF`.

## 3. Build the React editor UI

```bash
cd ~/NEXORA-STUDIO/ui || exit 1
npm ci || exit 1
npm run build || exit 1
```

This verifies the React/TypeScript UI only. The web UI still has independent browser-side scene state and is not yet bridged to the native DataModel.

## 4. Optional native SDL2/OpenGL ES shell

Only after SDL2 and OpenGL ES development libraries are correctly installed and discoverable through `pkg-config` / the linker:

```bash
cd ~/NEXORA-STUDIO || exit 1
cmake -S . -B build-native \
  -DNEXORA_ENABLE_LUAU=ON \
  -DNEXORA_BUILD_NATIVE_EDITOR=ON \
  -DCMAKE_BUILD_TYPE=Release || exit 1
cmake --build build-native -j2 || exit 1
```

If CMake reports that SDL2 or GLESv2 is missing, resolve that package/toolchain dependency before treating the native editor build as tested. Do not confuse a successful headless CTest run with a successful native GUI or Android build.

## 5. Safe archive backup to Android Downloads

```bash
termux-setup-storage
mkdir -p ~/storage/downloads
cd ~ || exit 1
zip -r "$HOME/storage/downloads/NEXORA-STUDIO-SOURCE-$(date +%Y%m%d-%H%M%S).zip" NEXORA-STUDIO \
  -x 'NEXORA-STUDIO/.git/*' \
     'NEXORA-STUDIO/**/node_modules/*' \
     'NEXORA-STUDIO/build/*' \
     'NEXORA-STUDIO/build-*/*' \
     'NEXORA-STUDIO/**/.gradle/*'
```
