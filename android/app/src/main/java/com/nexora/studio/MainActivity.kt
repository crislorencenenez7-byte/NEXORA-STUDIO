package com.nexora.studio

import android.app.Activity
import android.app.AlertDialog
import android.app.DownloadManager
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.ActivityInfo
import android.net.Uri
import android.os.Bundle
import android.os.Environment
import android.os.Handler
import android.os.Looper
import android.provider.Settings
import android.util.Log
import android.view.View
import android.webkit.ConsoleMessage
import android.webkit.WebChromeClient
import android.webkit.JavascriptInterface
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import java.io.ByteArrayInputStream
import android.webkit.WebView
import android.webkit.WebViewClient
import android.graphics.Color
import androidx.core.content.FileProvider
import androidx.webkit.WebViewAssetLoader
import org.json.JSONObject
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import java.util.Locale

class MainActivity : Activity() {
    private lateinit var webView: WebView
    private lateinit var assetLoader: WebViewAssetLoader

    private val mainHandler = Handler(Looper.getMainLooper())
    private var downloadId = -1L
    private var downloadedApk: File? = null
    private var receiverRegistered = false
    private var pendingUpdateVersion: String? = null
    private var pendingUpdateFileName: String? = null
    private var pendingUpdateUrl: String? = null

    private val downloadReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            if (intent?.action != DownloadManager.ACTION_DOWNLOAD_COMPLETE) return

            val completedId = intent.getLongExtra(
                DownloadManager.EXTRA_DOWNLOAD_ID, -1L
            )
            if (completedId != downloadId) return

            val manager = getSystemService(DOWNLOAD_SERVICE) as DownloadManager
            val query = DownloadManager.Query().setFilterById(downloadId)
            val cursor = manager.query(query)

            cursor.use {
                if (it != null && it.moveToFirst()) {
                    val status = it.getInt(
                        it.getColumnIndexOrThrow(DownloadManager.COLUMN_STATUS)
                    )
                    if (status == DownloadManager.STATUS_SUCCESSFUL) {
                        downloadedApk?.let { file -> installApk(file) }
                    } else {
                        showMessage("Hindi natapos ang APK download. Subukan ulit.")
                    }
                }
            }
        }
    }

    @Suppress("DEPRECATION")
    private fun hideSystemUI() {
        window.decorView.systemUiVisibility = (
            View.SYSTEM_UI_FLAG_FULLSCREEN
                or View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                or View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                or View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                or View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                or View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
            )
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        requestedOrientation = ActivityInfo.SCREEN_ORIENTATION_LANDSCAPE
        window.statusBarColor = Color.rgb(15, 17, 22)
        window.navigationBarColor = Color.rgb(15, 17, 22)
        hideSystemUI()

        assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler(
                "/assets/",
                WebViewAssetLoader.AssetsPathHandler(this)
            )
            .build()

        webView = WebView(this).apply {
            setBackgroundColor(Color.rgb(15, 17, 22))
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.allowFileAccess = false
            settings.allowContentAccess = false
            addJavascriptInterface(AndroidBridge(), "NexoraAndroid")

            webViewClient = object : WebViewClient() {
                private fun isTrustedAppUrl(url: android.net.Uri): Boolean {
                    return url.scheme == "https" &&
                        url.host == "appassets.androidplatform.net" &&
                        url.path?.startsWith("/assets/www/") == true
                }

                override fun shouldOverrideUrlLoading(
                    view: WebView,
                    request: WebResourceRequest
                ): Boolean {
                    return !isTrustedAppUrl(request.url)
                }

                override fun shouldInterceptRequest(
                    view: WebView,
                    request: WebResourceRequest
                ): WebResourceResponse? {
                    if (!isTrustedAppUrl(request.url)) {
                        return WebResourceResponse(
                            "text/plain",
                            "UTF-8",
                            403,
                            "Forbidden",
                            emptyMap(),
                            ByteArrayInputStream(ByteArray(0))
                        )
                    }

                    return assetLoader.shouldInterceptRequest(request.url)
                        ?: WebResourceResponse(
                            "text/plain",
                            "UTF-8",
                            404,
                            "Not Found",
                            emptyMap(),
                            ByteArrayInputStream(ByteArray(0))
                        )
                }

                override fun onPageFinished(view: WebView, url: String) {
                    super.onPageFinished(view, url)
                    notifyWebUpdateAvailable()
                }
            }

            webChromeClient = object : WebChromeClient() {
                override fun onConsoleMessage(message: ConsoleMessage): Boolean {
                    Log.e(
                        "NEXORA_WEB",
                        "${message.message()} | ${message.sourceId()}:${message.lineNumber()}"
                    )
                    return true
                }
            }
        }

        setContentView(webView)
        webView.loadUrl(
            "https://appassets.androidplatform.net/assets/www/index.html"
        )

        registerDownloadReceiver()
        checkForUpdates()
    }

    private fun registerDownloadReceiver() {
        val filter = IntentFilter(DownloadManager.ACTION_DOWNLOAD_COMPLETE)
        if (android.os.Build.VERSION.SDK_INT >= 33) {
            registerReceiver(downloadReceiver, filter, Context.RECEIVER_NOT_EXPORTED)
        } else {
            @Suppress("DEPRECATION")
            registerReceiver(downloadReceiver, filter)
        }
        receiverRegistered = true
    }

    private fun checkForUpdates() {
        Thread {
            var connection: HttpURLConnection? = null
            try {
                connection = URL(
                    "https://api.github.com/repos/crislorencenenez7-byte/NEXORA-STUDIO/releases/latest"
                ).openConnection() as HttpURLConnection

                connection.connectTimeout = 12000
                connection.readTimeout = 12000
                connection.setRequestProperty("Accept", "application/vnd.github+json")
                connection.setRequestProperty("User-Agent", "NEXORA-Studio-Android")

                if (connection.responseCode != HttpURLConnection.HTTP_OK) {
                    throw Exception("GitHub API returned ${connection.responseCode}")
                }

                val body = connection.inputStream.bufferedReader().use { it.readText() }
                val release = JSONObject(body)
                val tag = release.optString("tag_name")
                val assets = release.optJSONArray("assets") ?: return@Thread

                var apkUrl: String? = null
                var apkName: String? = null

                for (i in 0 until assets.length()) {
                    val asset = assets.getJSONObject(i)
                    val name = asset.optString("name")
                    val url = asset.optString("browser_download_url")
                    if (name.endsWith(".apk", ignoreCase = true) &&
                        url.startsWith("https://github.com/")) {
                        apkName = name
                        apkUrl = url
                        break
                    }
                }

                if (tag.isBlank() || apkUrl == null || apkName == null) {
                    return@Thread
                }

                val currentVersion = packageManager
                    .getPackageInfo(packageName, 0).versionName ?: "0.0.0"

                if (isNewerVersion(tag, currentVersion)) {
                    mainHandler.post {
                        pendingUpdateVersion = tag
                        pendingUpdateFileName = apkName
                        pendingUpdateUrl = apkUrl
                        notifyWebUpdateAvailable()
                    }
                }
            } catch (e: Exception) {
                Log.w("NEXORA_UPDATE", "Update check failed: ${e.message}")
            } finally {
                connection?.disconnect()
            }
        }.start()
    }

    private fun versionParts(value: String): List<Int> {
        return value.removePrefix("v")
            .substringBefore("-")
            .split(".")
            .map { it.toIntOrNull() ?: 0 }
    }

    private fun isNewerVersion(remote: String, local: String): Boolean {
        val a = versionParts(remote)
        val b = versionParts(local)
        for (i in 0 until maxOf(a.size, b.size)) {
            val x = a.getOrElse(i) { 0 }
            val y = b.getOrElse(i) { 0 }
            if (x != y) return x > y
        }
        return false
    }

    private fun notifyWebUpdateAvailable() {
        val version = pendingUpdateVersion ?: return
        if (!::webView.isInitialized) return
        val safeVersion = JSONObject.quote(version)
        webView.post {
            webView.evaluateJavascript(
                "window.onNexoraUpdateAvailable?.($safeVersion)",
                null
            )
        }
    }

    private inner class AndroidBridge {
        @JavascriptInterface
        fun onPageReady() {
            mainHandler.post {
                notifyWebUpdateAvailable()
            }
        }

        @JavascriptInterface
        fun downloadUpdate() {
            mainHandler.post {
                val fileName = pendingUpdateFileName
                val url = pendingUpdateUrl
                if (fileName != null && url != null) {
                    this@MainActivity.downloadUpdate(fileName, url)
                } else {
                    showMessage("Walang available na update download.")
                }
            }
        }
    }

    private fun downloadUpdate(fileName: String, url: String) {
        try {
            val directory = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS)
                ?: throw Exception("Download storage unavailable")

            val apk = File(directory, fileName)
            if (apk.exists()) apk.delete()
            downloadedApk = apk

            val request = DownloadManager.Request(Uri.parse(url))
                .setTitle("NEXORA Studio Update")
                .setDescription("Downloading $fileName")
                .setMimeType("application/vnd.android.package-archive")
                .setNotificationVisibility(
                    DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED
                )
                .setDestinationUri(Uri.fromFile(apk))

            val manager = getSystemService(DOWNLOAD_SERVICE) as DownloadManager
            downloadId = manager.enqueue(request)

            showMessage("Sinimulan na ang APK download.")
        } catch (e: Exception) {
            showMessage("Hindi masimulan ang download: ${e.message}")
        }
    }

    private fun installApk(file: File) {
        if (!file.exists() || file.length() == 0L) {
            showMessage("Hindi makita ang na-download na APK.")
            return
        }

        if (android.os.Build.VERSION.SDK_INT >= 26 &&
            !packageManager.canRequestPackageInstalls()) {
            AlertDialog.Builder(this)
                .setTitle("Allow app installation")
                .setMessage(
                    "Payagan ang NEXORA Studio na magbukas ng Android installer. " +
                    "I-enable ang Allow from this source, pagkatapos bumalik sa app."
                )
                .setPositiveButton("Open Settings") { _, _ ->
                    downloadedApk = file
                    startActivity(
                        Intent(
                            Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                            Uri.parse("package:$packageName")
                        )
                    )
                }
                .setNegativeButton("Cancel", null)
                .show()
            return
        }

        try {
            val uri = FileProvider.getUriForFile(
                this,
                "$packageName.fileprovider",
                file
            )

            val intent = Intent(Intent.ACTION_VIEW).apply {
                setDataAndType(uri, "application/vnd.android.package-archive")
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
            }
            startActivity(intent)
        } catch (e: Exception) {
            showMessage("Hindi mabuksan ang Android installer: ${e.message}")
        }
    }

    override fun onResume() {
        super.onResume()
        hideSystemUI()
    }

    private fun showMessage(message: String) {
        mainHandler.post {
            if (!isFinishing) {
                AlertDialog.Builder(this)
                    .setMessage(message)
                    .setPositiveButton("OK", null)
                    .show()
            }
        }
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) hideSystemUI()
    }

    override fun onDestroy() {
        if (receiverRegistered) {
            try {
                unregisterReceiver(downloadReceiver)
            } catch (_: Exception) {
            }
        }

        if (::webView.isInitialized) webView.destroy()
        super.onDestroy()
    }
}
