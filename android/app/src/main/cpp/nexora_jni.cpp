#include <jni.h>

#include <string>

#include "nexora/EditorSession.hpp"

namespace {

// One editor world for the life of the app process.
nexora::scripting::EditorSession& session() {
    static nexora::scripting::EditorSession instance;
    return instance;
}

// Bytes are passed both ways so any UTF-8 text (such as emoji) survives.
std::string read(JNIEnv* env, jbyteArray input) {
    const jsize length = env->GetArrayLength(input);
    std::string text(static_cast<std::size_t>(length), '\0');
    env->GetByteArrayRegion(input, 0, length, reinterpret_cast<jbyte*>(text.data()));
    return text;
}

jbyteArray write(JNIEnv* env, const std::string& text) {
    const jsize size = static_cast<jsize>(text.size());
    jbyteArray bytes = env->NewByteArray(size);
    if (bytes) env->SetByteArrayRegion(bytes, 0, size, reinterpret_cast<const jbyte*>(text.data()));
    return bytes;
}

} // namespace

extern "C" JNIEXPORT jbyteArray JNICALL
Java_com_nexora_studio_NexoraEngine_nativeSync(JNIEnv* env, jobject, jbyteArray records) {
    return write(env, session().sync(read(env, records)));
}

extern "C" JNIEXPORT jbyteArray JNICALL
Java_com_nexora_studio_NexoraEngine_nativeRun(JNIEnv* env, jobject, jbyteArray source) {
    return write(env, session().run(read(env, source)));
}

extern "C" JNIEXPORT jbyteArray JNICALL
Java_com_nexora_studio_NexoraEngine_nativePlay(JNIEnv* env, jobject, jbyteArray command) {
    return write(env, session().play(read(env, command)));
}
