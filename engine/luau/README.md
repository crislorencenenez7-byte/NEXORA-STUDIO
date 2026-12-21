# NEXORA Luau Runtime Foundation

NEXORA uses the official open-source Luau language implementation as its scripting language. Script files use `.luau` and are intended to be organized as Server Script, Local Script, and Module Script.

## Native runtime build

The top-level CMake option is off by default so the existing SDL2/OpenGL editor build does not unexpectedly download another dependency. Enable the Luau VM/compiler with:

```sh
cmake -S . -B build -DNEXORA_ENABLE_LUAU=ON
cmake --build build --target nexora_luau
```

CMake fetches Luau from `https://github.com/luau-lang/luau`. The project links the official `Luau.Compiler` and `Luau.VM` targets. Keep the Luau license and notices with redistributed builds.

## Current scope

- Embeds the official Luau compiler and VM.
- Provides independent VM instances for Server, Client, and Module contexts.
- Captures `print()` output through a host callback.
- Uses Luau's sandbox helpers to isolate/protect the VM environment.
- Includes `.server.luau`, `.client.luau`, and module examples.

## Not yet implemented

This is the language/runtime foundation, not a finished Roblox-equivalent engine API. `game`, `workspace`, `Players`, `Instance`, `Vector3`, `task`, RemoteEvent/RemoteFunction, physics bindings, script scheduling, module loading, and server-authoritative networking still need native engine bindings. The sample gameplay scripts document the intended API shape and are not executable until those services are implemented. Do not expose unrestricted OS, filesystem, or network APIs to user scripts.
