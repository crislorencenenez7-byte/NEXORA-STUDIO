cmake_minimum_required(VERSION 3.18)

project(NEXORA_STUDIO VERSION 0.2.0 LANGUAGES CXX)

add_subdirectory(engine/scene)

option(NEXORA_ENABLE_LUAU "Build the native Luau scripting runtime" OFF)
if(NEXORA_ENABLE_LUAU)
    add_subdirectory(engine/luau)
endif()

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

find_package(PkgConfig REQUIRED)
pkg_check_modules(SDL2 REQUIRED IMPORTED_TARGET sdl2)

find_library(GLES_LIBRARY GLESv2 REQUIRED)

set(IMGUI_DIR ${CMAKE_SOURCE_DIR}/third_party/imgui)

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

target_compile_definitions(nexora-studio PRIVATE
    IMGUI_IMPL_OPENGL_ES3
)

target_link_libraries(nexora-studio PRIVATE
    nexora_scene
    PkgConfig::SDL2
    ${GLES_LIBRARY}
)

target_compile_options(nexora-studio PRIVATE
    -Wall
    -Wextra
)

message(STATUS "NEXORA STUDIO v0.2.0")
message(STATUS "Renderer: OpenGL ES 3")
message(STATUS "Editor: Dear ImGui")
