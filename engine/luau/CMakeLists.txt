include(FetchContent)

set(LUAU_BUILD_CLI OFF CACHE BOOL "" FORCE)
set(LUAU_BUILD_TESTS OFF CACHE BOOL "" FORCE)
set(LUAU_BUILD_WEB OFF CACHE BOOL "" FORCE)
set(LUAU_BUILD_SHARED OFF CACHE BOOL "" FORCE)

FetchContent_Declare(
    Luau
    GIT_REPOSITORY https://github.com/luau-lang/luau.git
    GIT_TAG 658989e5a686c2983fc47bbf28c20a4733aef232
)
FetchContent_MakeAvailable(Luau)

add_library(nexora_luau STATIC
    src/LuauRuntime.cpp
    src/ScriptRunner.cpp
    src/EditorSession.cpp
)
target_include_directories(nexora_luau PUBLIC
    include
)
target_link_libraries(nexora_luau PUBLIC
    nexora_scene
    Luau.Compiler
    Luau.VM
)
target_compile_features(nexora_luau PUBLIC cxx_std_17)

add_executable(nexora_luau_smoke tests/runtime_smoke.cpp)
target_link_libraries(nexora_luau_smoke PRIVATE nexora_luau)

target_compile_definitions(nexora_luau_smoke PRIVATE
    NEXORA_SERVICES_PATH="${CMAKE_CURRENT_SOURCE_DIR}/feature-pack/t/NEXORA-LUAU-1-8/src/NexoraServices.lua"
    NEXORA_FEATURE_SMOKE_PATH="${CMAKE_CURRENT_SOURCE_DIR}/feature-pack/t/NEXORA-LUAU-1-8/tests/feature_smoke.lua"
)

add_executable(nexora_luau_safety tests/safety_smoke.cpp)
target_link_libraries(nexora_luau_safety PRIVATE nexora_luau)
