#!/data/data/com.termux/files/usr/bin/bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BUILD_DIR="${NEXORA_BUILD_DIR:-$ROOT/build-termux}"
JOBS="${NEXORA_JOBS:-2}"

for tool in cmake clang++ git; do
  if ! command -v "$tool" >/dev/null 2>&1; then
    printf 'Missing tool: %s\nInstall with: pkg install cmake clang git make pkg-config -y\n' "$tool" >&2
    exit 1
  fi
done

cmake -S "$ROOT" -B "$BUILD_DIR" \
  -DNEXORA_ENABLE_LUAU=ON \
  -DNEXORA_BUILD_NATIVE_EDITOR=OFF \
  -DCMAKE_BUILD_TYPE=Release
cmake --build "$BUILD_DIR" -j"$JOBS"
ctest --test-dir "$BUILD_DIR" --output-on-failure
