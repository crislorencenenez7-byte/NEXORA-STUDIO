package com.nexora.studio

import android.app.Activity
import android.app.AlertDialog
import android.app.DownloadManager
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.PackageInfo
import android.content.pm.PackageManager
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
import android.webkit.WebView
import android.webkit.WebViewClient
import android.graphics.Color
import androidx.core.content.FileProvider
import androidx.webkit.WebViewAssetLoader
import org.json.JSONObject
import java.io.ByteArrayInputStream
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import java.security.MessageDigest

class MainActivity : Activity() {

    private companion object {
        const val REQUEST_SAVE_FILE = 4101
        const val REQUEST_OPEN_FILE = 4102
        const val MAX_PROJECT_BYTES = 5 * 1024 * 1024
    }

    private lateinit var webView: WebView
    private var pendingExport: String? = null
    private lateinit var assetLoader: WebViewAssetLoader

    private val mainHandler = Handler(Looper.getMainLooper())

    private var downloadId = -1L
    private var downloadedApk: File? = null
    private var receiverRegistered = false
    private var awaitingInstallPermission = false

    private var pendingUpdateVersion: String? = null
    private var pendingUpdateFileName: String? = null
    private var pendingUpdateUrl: String? = null

    private var downloadMonitor: Runnable? = null
    private var lastUpdateCheckAt = 0L

    private val downloadReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            if (intent?.action != DownloadManager.ACTION_DOWNLOAD_COMPLETE) return

            val completedId = intent.getLongExtra(
                DownloadManager.EXTRA_DOWNLOAD_ID, -1L
            )

            if (completedId != downloadId) return

            val manager = getSystemService(DOWNLOAD_SERVICE) as DownloadManager
            val cursor = manager.query(
                DownloadManager.Query().setFilterById(downloadId)
            )

            cursor.use {
                if (it != null && it.moveToFirst()) {
                    val status = it.getInt(
                        it.getColumnIndexOrThrow(
                            DownloadManager.COLUMN_STATUS
                        )
                    )

                    if (status == DownloadManager.STATUS_SUCCESSFUL) {
                        stopDownloadMonitor()
                        downloadedApk?.let { apk ->
                            setUpdateStatus("Validating APK", 100)
                            installApk(apk)
                        }
                    } else {
                        stopDownloadMonitor()
                        downloadId = -1L
                        setUpdateStatus("Download failed", 0)
                        showMessage(
                            "Hindi natapos ang download. " +
                            "Pakisubukan ulit."
                        )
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
            settings.useWideViewPort = true // lets the page's UI size setting take effect
            settings.domStorageEnabled = true
            settings.allowFileAccess = false
            settings.allowContentAccess = false

            addJavascriptInterface(AndroidBridge(), "NexoraAndroid")

            webViewClient = object : WebViewClient() {

                private fun isTrustedAppUrl(url: Uri): Boolean {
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

                    // Publishing talks to this one server over HTTPS.
                    if (request.url.scheme == "https" && request.url.host == "mxcbrzdrnuornsezxljp.supabase.co") {
                        return null
                    }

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
                override fun onConsoleMessage(
                    message: ConsoleMessage
                ): Boolean {
                    Log.e(
                        "NEXORA_WEB",
                        "${message.message()} | " +
                            "${message.sourceId()}:${message.lineNumber()}"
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
        val filter = IntentFilter(
            DownloadManager.ACTION_DOWNLOAD_COMPLETE
        )

        if (android.os.Build.VERSION.SDK_INT >= 33) {
            registerReceiver(
                downloadReceiver,
                filter,
                Context.RECEIVER_NOT_EXPORTED
            )
        } else {
            @Suppress("DEPRECATION")
            registerReceiver(downloadReceiver, filter)
        }

        receiverRegistered = true
    }

    private fun checkForUpdates() {
        lastUpdateCheckAt = System.currentTimeMillis()
        Thread {
            var connection: HttpURLConnection? = null

            try {
                connection = URL(
                    "https://api.github.com/repos/" +
                        "crislorencenenez7-byte/NEXORA-STUDIO/releases/latest"
                ).openConnection() as HttpURLConnection

                connection.connectTimeout = 15000
                connection.readTimeout = 15000
                connection.setRequestProperty(
                    "Accept",
                    "application/vnd.github+json"
                )
                connection.setRequestProperty(
                    "User-Agent",
                    "NEXORA-Studio-Android"
                )

                if (connection.responseCode != HttpURLConnection.HTTP_OK) {
                    throw Exception(
                        "GitHub API returned ${connection.responseCode}"
                    )
                }

                val body = connection.inputStream
                    .bufferedReader()
                    .use { it.readText() }

                val release = JSONObject(body)

                if (release.optBoolean("draft", false) ||
                    release.optBoolean("prerelease", false)) {
                    return@Thread
                }

                val tag = release.optString("tag_name")
                val assets = release.optJSONArray("assets")
                    ?: return@Thread

                var apkUrl: String? = null
                var apkName: String? = null

                for (i in 0 until assets.length()) {
                    val asset = assets.getJSONObject(i)
                    val name = asset.optString("name")
                    val url = asset.optString("browser_download_url")

                    if (name.startsWith("NEXORA-Studio-") &&
                        name.endsWith(".apk", true) &&
                        url.startsWith("https://github.com/") &&
                        !url.contains("/archive/")) {
                        apkName = name
                        apkUrl = url
                        break
                    }
                }

                if (tag.isBlank() || apkUrl == null || apkName == null) {
                    return@Thread
                }

                val currentVersion = packageManager
                    .getPackageInfo(packageName, 0)
                    .versionName ?: "0.0.0"

                if (isNewerVersion(tag, currentVersion)) {
                    mainHandler.post {
                        pendingUpdateVersion = tag
                        pendingUpdateFileName = apkName
                        pendingUpdateUrl = apkUrl
                        notifyWebUpdateAvailable()
                    }
                }

            } catch (e: Exception) {
                Log.w(
                    "NEXORA_UPDATE",
                    "Update check failed: ${e.message}"
                )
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

    private fun isNewerVersion(
        remote: String,
        local: String
    ): Boolean {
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

    private fun setUpdateStatus(status: String, progress: Int) {
        if (!::webView.isInitialized) return

        val safeStatus = JSONObject.quote(status)
        val safeProgress = progress.coerceIn(0, 100)

        webView.post {
            webView.evaluateJavascript(
                "window.onNexoraUpdateStatus?.(" +
                    "$safeStatus,$safeProgress)",
                null
            )
        }
    }

    private inner class AndroidBridge {

        @JavascriptInterface
        fun runLuau(source: String): String = NexoraEngine.run(source)

        @JavascriptInterface
        fun saveWorld(): String = NexoraEngine.save()

        @JavascriptInterface
        fun loadWorld(data: String): Boolean = NexoraEngine.load(data)

        @JavascriptInterface
        fun saveFile(name: String, content: String) {
            runOnUiThread {
                pendingExport = content
                startFilePicker(
                    Intent(Intent.ACTION_CREATE_DOCUMENT)
                        .addCategory(Intent.CATEGORY_OPENABLE)
                        .setType("application/octet-stream")
                        .putExtra(Intent.EXTRA_TITLE, name),
                    REQUEST_SAVE_FILE
                )
            }
        }

        @JavascriptInterface
        fun openFile() {
            runOnUiThread {
                startFilePicker(
                    Intent(Intent.ACTION_OPEN_DOCUMENT)
                        .addCategory(Intent.CATEGORY_OPENABLE)
                        .setType("*/*"),
                    REQUEST_OPEN_FILE
                )
            }
        }

        @JavascriptInterface
        fun syncScene(records: String): String = NexoraEngine.sync(records)

        @JavascriptInterface
        fun play(command: String): String = NexoraEngine.play(command)

        @JavascriptInterface
        fun onPageReady() {
            mainHandler.post {
                notifyWebUpdateAvailable()
            }
        }

        @JavascriptInterface
        fun downloadUpdate() {
            mainHandler.post {
                val name = pendingUpdateFileName
                val url = pendingUpdateUrl

                if (name != null && url != null) {
                    this@MainActivity.downloadUpdate(name, url)
                } else {
                    showMessage("Walang available na update.")
                }
            }
        }
    }

    private fun downloadUpdate(fileName: String, url: String) {
        try {
            if (downloadId != -1L) {
                showMessage("May kasalukuyang download.")
                return
            }

            if (!url.startsWith("https://github.com/")) {
                throw Exception("Untrusted download URL")
            }

            val safeName = File(fileName).name

            if (!safeName.endsWith(".apk", true)) {
                throw Exception("Invalid APK filename")
            }

            val directory = getExternalFilesDir(
                Environment.DIRECTORY_DOWNLOADS
            ) ?: throw Exception("Download storage unavailable")

            val apk = File(directory, safeName)

            if (apk.exists() && !apk.delete()) {
                throw Exception("Cannot replace previous APK")
            }

            downloadedApk = apk

            val request = DownloadManager.Request(Uri.parse(url))
                .setTitle("NEXORA Studio Update")
                .setDescription("Downloading $safeName")
                .setMimeType("application/vnd.android.package-archive")
                .setNotificationVisibility(
                    DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED
                )
                .setDestinationInExternalFilesDir(
                    this,
                    Environment.DIRECTORY_DOWNLOADS,
                    safeName
                )

            val manager = getSystemService(
                DOWNLOAD_SERVICE
            ) as DownloadManager

            downloadId = manager.enqueue(request)

            setUpdateStatus("Downloading update", 0)
            startDownloadMonitor()

        } catch (e: Exception) {
            downloadId = -1L
            setUpdateStatus("Download failed", 0)
            showMessage("Download error: ${e.message}")
        }
    }

    private fun startDownloadMonitor() {
        stopDownloadMonitor()

        val monitor = object : Runnable {
            override fun run() {
                if (downloadId == -1L) return

                try {
                    val manager = getSystemService(
                        DOWNLOAD_SERVICE
                    ) as DownloadManager

                    val cursor = manager.query(
                        DownloadManager.Query().setFilterById(downloadId)
                    )

                    cursor.use {
                        if (it != null && it.moveToFirst()) {
                            val total = it.getLong(
                                it.getColumnIndexOrThrow(
                                    DownloadManager.COLUMN_TOTAL_SIZE_BYTES
                                )
                            )

                            val downloaded = it.getLong(
                                it.getColumnIndexOrThrow(
                                    DownloadManager.COLUMN_BYTES_DOWNLOADED_SO_FAR
                                )
                            )

                            if (total > 0L) {
                                val progress = (
                                    downloaded * 100L / total
                                ).toInt()

                                setUpdateStatus(
                                    "Downloading update",
                                    progress
                                )
                            }
                        }
                    }
                } catch (e: Exception) {
                    Log.w("NEXORA_UPDATE", "Progress error", e)
                }

                mainHandler.postDelayed(this, 500)
            }
        }

        downloadMonitor = monitor
        mainHandler.post(monitor)
    }

    private fun stopDownloadMonitor() {
        downloadMonitor?.let {
            mainHandler.removeCallbacks(it)
        }
        downloadMonitor = null
    }

    private fun certificateHashes(info: PackageInfo): Set<String> {
        val signatures = if (
            android.os.Build.VERSION.SDK_INT >= 28
        ) {
            info.signingInfo?.apkContentsSigners
        } else {
            @Suppress("DEPRECATION")
            info.signatures
        } ?: return emptySet()

        return signatures.map {
            val digest = MessageDigest.getInstance("SHA-256")
                .digest(it.toByteArray())

            digest.joinToString("") { byte ->
                "%02X".format(byte)
            }
        }.toSet()
    }

    @Suppress("DEPRECATION")
    private fun validateDownloadedApk(file: File): Boolean {
        if (!file.exists() || file.length() < 100_000L) {
            showMessage("APK file is missing or incomplete.")
            return false
        }

        val flags = if (
            android.os.Build.VERSION.SDK_INT >= 28
        ) {
            PackageManager.GET_SIGNING_CERTIFICATES
        } else {
            PackageManager.GET_SIGNATURES
        }

        val archiveInfo = packageManager.getPackageArchiveInfo(
            file.absolutePath,
            flags
        )

        if (archiveInfo == null) {
            showMessage("Invalid APK file.")
            return false
        }

        if (archiveInfo.packageName != packageName) {
            showMessage("APK package ID does not match NEXORA Studio.")
            return false
        }

        val installedInfo = packageManager.getPackageInfo(
            packageName,
            flags
        )

        val installedVersion = if (
            android.os.Build.VERSION.SDK_INT >= 28
        ) {
            installedInfo.longVersionCode
        } else {
            @Suppress("DEPRECATION")
            installedInfo.versionCode.toLong()
        }

        val downloadedVersion = if (
            android.os.Build.VERSION.SDK_INT >= 28
        ) {
            archiveInfo.longVersionCode
        } else {
            @Suppress("DEPRECATION")
            archiveInfo.versionCode.toLong()
        }

        if (downloadedVersion <= installedVersion) {
            showMessage("APK version is not newer than installed version.")
            return false
        }

        val installedCerts = certificateHashes(installedInfo)
        val downloadedCerts = certificateHashes(archiveInfo)

        if (installedCerts.isEmpty() ||
            downloadedCerts.isEmpty() ||
            installedCerts != downloadedCerts) {
            showMessage(
                "Signing certificate mismatch. " +
                    "The update was blocked to protect your app."
            )
            return false
        }

        return true
    }

    private fun installApk(file: File) {
        if (!validateDownloadedApk(file)) {
            setUpdateStatus("APK validation failed", 0)
            downloadId = -1L
            return
        }

        if (
            android.os.Build.VERSION.SDK_INT >= 26 &&
            !packageManager.canRequestPackageInstalls()
        ) {
            awaitingInstallPermission = true

            AlertDialog.Builder(this)
                .setTitle("Allow app installation")
                .setMessage(
                    "Enable Allow from this source for NEXORA Studio. " +
                        "Return here afterward to continue installation."
                )
                .setPositiveButton("Open Settings") { _, _ ->
                    startActivity(
                        Intent(
                            Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                            Uri.parse("package:$packageName")
                        )
                    )
                }
                .setNegativeButton("Cancel") { _, _ ->
                    awaitingInstallPermission = false
                    downloadId = -1L
                    setUpdateStatus("Installation cancelled", 0)
                }
                .show()

            return
        }

        try {
            setUpdateStatus("Opening Android installer", 100)

            val uri = FileProvider.getUriForFile(
                this,
                "$packageName.fileprovider",
                file
            )

            val intent = Intent(Intent.ACTION_VIEW).apply {
                setDataAndType(
                    uri,
                    "application/vnd.android.package-archive"
                )
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
            }

            startActivity(intent)
            downloadId = -1L

        } catch (e: Exception) {
            downloadId = -1L
            setUpdateStatus("Installation could not start", 0)
            showMessage("Installer error: ${e.message}")
        }
    }

    override fun onResume() {
        super.onResume()
        hideSystemUI()

        // Retry update checks when returning to the app.
        if (System.currentTimeMillis() - lastUpdateCheckAt >= 5 * 60 * 1000L) {
            checkForUpdates()
        }

        if (awaitingInstallPermission) {
            awaitingInstallPermission = false

            if (
                android.os.Build.VERSION.SDK_INT < 26 ||
                packageManager.canRequestPackageInstalls()
            ) {
                downloadedApk?.let { installApk(it) }
            } else {
                downloadId = -1L
                setUpdateStatus(
                    "Installation permission not granted",
                    0
                )
            }
        }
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

    private fun startFilePicker(intent: Intent, request: Int) {
        try {
            startActivityForResult(intent, request)
        } catch (e: Exception) {
            tellPage("window.nexoraFileMessage", "No file app is available.")
        }
    }

    private fun tellPage(function: String, text: String) {
        webView.evaluateJavascript("$function && $function(${JSONObject.quote(text)})", null)
    }

    @Deprecated("Deprecated in Java")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (requestCode != REQUEST_SAVE_FILE && requestCode != REQUEST_OPEN_FILE) return
        val uri = data?.data
        if (resultCode != RESULT_OK || uri == null) {
            pendingExport = null
            return
        }
        try {
            if (requestCode == REQUEST_SAVE_FILE) {
                val content = pendingExport ?: error("Nothing to save")
                contentResolver.openOutputStream(uri, "wt")!!.use { it.write(content.toByteArray(Charsets.UTF_8)) }
                pendingExport = null
                tellPage("window.nexoraFileMessage", "Project file saved.")
            } else {
                val bytes = contentResolver.openInputStream(uri)!!.use { input ->
                    val out = java.io.ByteArrayOutputStream()
                    val buffer = ByteArray(8192)
                    while (true) {
                        val count = input.read(buffer)
                        if (count < 0) break
                        out.write(buffer, 0, count)
                        if (out.size() > MAX_PROJECT_BYTES) error("File is too large")
                    }
                    out.toByteArray()
                }
                tellPage("window.nexoraFileOpened", bytes.toString(Charsets.UTF_8))
            }
        } catch (e: Exception) {
            tellPage("window.nexoraFileMessage", "The file could not be ${if (requestCode == REQUEST_SAVE_FILE) "saved" else "opened"}.")
        }
    }

    override fun onDestroy() {
        stopDownloadMonitor()

        if (receiverRegistered) {
            try {
                unregisterReceiver(downloadReceiver)
            } catch (_: Exception) {
            }
        }

        if (::webView.isInitialized) {
            webView.destroy()
        }

        super.onDestroy()
    }
}
