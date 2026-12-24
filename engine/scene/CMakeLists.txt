add_library(nexora_scene STATIC
    src/Scene.cpp
    src/PlayWorld.cpp
)

target_include_directories(nexora_scene PUBLIC
    ${CMAKE_CURRENT_SOURCE_DIR}/include
)

target_compile_features(nexora_scene PUBLIC cxx_std_20)

if(BUILD_TESTING)
    add_executable(nexora_datamodel_smoke tests/datamodel_smoke.cpp)
    target_link_libraries(nexora_datamodel_smoke PRIVATE nexora_scene)
    add_test(NAME nexora_datamodel_smoke COMMAND nexora_datamodel_smoke)
    add_executable(nexora_play_smoke tests/play_smoke.cpp)
    target_link_libraries(nexora_play_smoke PRIVATE nexora_scene)
    add_test(NAME nexora_play_smoke COMMAND nexora_play_smoke)
endif()
