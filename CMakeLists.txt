cmake_minimum_required(VERSION 3.18)

project(NEXORA_STUDIO VERSION 1.10.0 LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

include(CTest)
add_subdirectory(engine/scene)

option(NEXORA_ENABLE_LUAU "Build the native Luau scripting runtime and smoke tests" ON)
if(NEXORA_ENABLE_LUAU)
    add_subdirectory(engine/luau)
    if(BUILD_TESTING)
        add_test(NAME nexora_luau_smoke COMMAND nexora_luau_smoke)
        add_test(NAME nexora_luau_safety COMMAND nexora_luau_safety)
    endif()
endif()

option(NEXORA_BUILD_NATIVE_EDITOR "Build the SDL2/OpenGL ES native editor shell" ON)
if(NEXORA_BUILD_NATIVE_EDITOR)
    find_package(PkgConfig REQUIRED)
    pkg_check_modules(SDL2 REQUIRED IMPORTED_TARGET sdl2)
    find_library(GLES_LIBRARY GLESv2 REQUIRED)

    set(IMGUI_DIR ${CMAKE_SOURCE_DIR}/third_party/imgui)
    if(NOT EXISTS "${IMGUI_DIR}/imgui.cpp")
        message(FATAL_ERROR "Dear ImGui is missing. Initialize or restore third_party/imgui before building the native editor.")
    endif()

    add_executable(nexora-studio
        src/main.cpp
        ${IMGUI_DIR}/imgui.cpp
        ${IMGUI_DIR}/imgui_draw.cpp
        ${IMGUI_DIR}/imgui_tables.cpp
        ${IMGUI_DIR}/imgui_widgets.cpp
        ${IMGUI_DIR}/backends/imgui_impl_sdl2.cpp
        ${IMGUI_DIR}/backends/imgui_impl_opengl3.cpp
    )

    target_include_directories(nexora-studio PRIVATE
        ${IMGUI_DIR}
        ${IMGUI_DIR}/backends
        ${PREFIX}/include
    )
    target_compile_definitions(nexora-studio PRIVATE IMGUI_IMPL_OPENGL_ES3)
    target_link_libraries(nexora-studio PRIVATE
        nexora_scene
        PkgConfig::SDL2
        ${GLES_LIBRARY}
    )
    target_compile_options(nexora-studio PRIVATE -Wall -Wextra)
endif()

message(STATUS "NEXORA STUDIO v${PROJECT_VERSION}")
message(STATUS "Authoritative model: DataModel / Instance hierarchy")
message(STATUS "Luau runtime: ${NEXORA_ENABLE_LUAU}")
message(STATUS "Native editor shell: ${NEXORA_BUILD_NATIVE_EDITOR}")
