#include <jni.h>

#include <string>

#include "nexora/ScriptRunner.hpp"

// Bytes are passed both ways so any UTF-8 text (such as emoji) survives.
// The first byte of the reply is '1' on success and '0' on failure.
extern "C" JNIEXPORT jbyteArray JNICALL
Java_com_nexora_studio_NexoraEngine_nativeRun(JNIEnv* env, jobject, jbyteArray source) {
    const jsize length = env->GetArrayLength(source);
    std::string code(static_cast<std::size_t>(length), '\0');
    env->GetByteArrayRegion(source, 0, length, reinterpret_cast<jbyte*>(code.data()));

    const auto result = nexora::scripting::runScript(code);
    const std::string reply = (result.ok ? "1" : "0") + result.output;

    const jsize size = static_cast<jsize>(reply.size());
    jbyteArray bytes = env->NewByteArray(size);
    if (bytes) env->SetByteArrayRegion(bytes, 0, size, reinterpret_cast<const jbyte*>(reply.data()));
    return bytes;
}
