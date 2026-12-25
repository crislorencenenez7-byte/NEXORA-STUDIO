package com.nexora.studio

object NexoraEngine {
    private val loaded: Boolean = try {
        System.loadLibrary("nexora_android")
        true
    } catch (e: UnsatisfiedLinkError) {
        false
    }

    private external fun nativeSync(records: ByteArray): ByteArray
    private external fun nativeRun(source: ByteArray): ByteArray
    private external fun nativeSave(): ByteArray
    private external fun nativeLoad(data: ByteArray): Boolean
    private external fun nativePlay(command: ByteArray): ByteArray

    /** Both return JSON for the web editor, or "" if the native engine is unavailable. */
    @Synchronized
    fun sync(records: String): String =
        if (loaded) nativeSync(records.toByteArray(Charsets.UTF_8)).toString(Charsets.UTF_8) else ""

    @Synchronized
    fun run(source: String): String =
        if (loaded) nativeRun(source.toByteArray(Charsets.UTF_8)).toString(Charsets.UTF_8) else ""

    @Synchronized
    fun play(command: String): String =
        if (loaded) nativePlay(command.toByteArray(Charsets.UTF_8)).toString(Charsets.UTF_8) else ""

    @Synchronized
    fun save(): String = if (loaded) nativeSave().toString(Charsets.UTF_8) else ""

    @Synchronized
    fun load(data: String): Boolean = loaded && nativeLoad(data.toByteArray(Charsets.UTF_8))
}
