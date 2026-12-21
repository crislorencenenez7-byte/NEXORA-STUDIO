add_library(nexora_scene STATIC
    src/Scene.cpp
)

target_include_directories(nexora_scene PUBLIC
    ${CMAKE_CURRENT_SOURCE_DIR}/include
)

target_compile_features(nexora_scene PUBLIC cxx_std_17)
