cmake_minimum_required(VERSION 3.18)
project(nexora_android LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(BUILD_TESTING OFF)

set(NEXORA_ROOT ${CMAKE_CURRENT_SOURCE_DIR}/../../../../..)
add_subdirectory(${NEXORA_ROOT}/engine/scene scene)
add_subdirectory(${NEXORA_ROOT}/engine/luau luau EXCLUDE_FROM_ALL)

add_library(nexora_android SHARED nexora_jni.cpp)
target_link_libraries(nexora_android PRIVATE nexora_luau)
