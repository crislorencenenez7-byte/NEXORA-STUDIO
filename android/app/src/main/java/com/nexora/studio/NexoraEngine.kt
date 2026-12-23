package com.nexora.studio

import org.json.JSONObject

object NexoraEngine {
    private val loaded: Boolean = try {
        System.loadLibrary("nexora_android")
        true
    } catch (e: UnsatisfiedLinkError) {
        false
    }

    private external fun nativeRun(source: ByteArray): ByteArray

    /** Returns {"ok": Boolean, "output": String} for the web editor. */
    fun run(source: String): String {
        val reply = if (loaded) {
            nativeRun(source.toByteArray(Charsets.UTF_8)).toString(Charsets.UTF_8)
        } else {
            "0The native engine is not available on this device."
        }
        return JSONObject()
            .put("ok", reply.startsWith("1"))
            .put("output", reply.drop(1))
            .toString()
    }
}
