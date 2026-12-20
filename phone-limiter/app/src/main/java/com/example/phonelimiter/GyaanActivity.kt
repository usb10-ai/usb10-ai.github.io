package com.example.phonelimiter

import android.annotation.SuppressLint
import android.app.Activity
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.speech.tts.TextToSpeech
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebView
import android.webkit.WebViewClient
import java.util.Locale

/**
 * Gyaan (scroll-and-learn ideas), merged in from the separate Gyaan app. The web app lives in
 * assets/gyaan; this screen hosts it with the same native bridges (speech, share, version).
 * Time here counts as Phone Limiter time, so it's never limited.
 */
class GyaanActivity : Activity() {
    private lateinit var web: WebView
    private var tts: TextToSpeech? = null
    private var ttsReady = false

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(b: Bundle?) {
        super.onCreate(b)
        web = WebView(this)
        setContentView(web)
        web.settings.apply {
            javaScriptEnabled = true; domStorageEnabled = true; allowFileAccess = true
            textZoom = 100; mediaPlaybackRequiresUserGesture = false
        }
        web.addJavascriptInterface(Speech(), "AndroidTTS")
        web.addJavascriptInterface(AppBridge(), "AndroidApp")
        web.webViewClient = object : WebViewClient() {
            @Deprecated("Deprecated in Java")
            override fun shouldOverrideUrlLoading(v: WebView, url: String): Boolean {
                if (url.startsWith("file:///android_asset/")) return false
                runCatching { startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url))) }
                return true
            }
        }
        web.webChromeClient = WebChromeClient()
        tts = TextToSpeech(this) { ttsReady = it == TextToSpeech.SUCCESS }
        if (b != null) web.restoreState(b) else web.loadUrl("file:///android_asset/gyaan/index.html")
    }

    override fun onResume() { super.onResume(); Japa.ownScreensOpen++ }
    override fun onPause() { Japa.ownScreensOpen = (Japa.ownScreensOpen - 1).coerceAtLeast(0); super.onPause() }
    override fun onSaveInstanceState(out: Bundle) { super.onSaveInstanceState(out); web.saveState(out) }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        // Let the page close a lesson/sheet first; leave Gyaan only from its main feed.
        web.evaluateJavascript("window.gyaanBack ? String(window.gyaanBack()) : 'false'") { handled ->
            if (handled == null || !handled.contains("true")) finish()
        }
    }

    override fun onDestroy() { tts?.stop(); tts?.shutdown(); web.destroy(); super.onDestroy() }

    private inner class AppBridge {
        @JavascriptInterface fun versionName(): String = BuildConfig.VERSION_NAME
        @JavascriptInterface fun versionCode(): String = BuildConfig.VERSION_CODE.toString()
        /** Gyaan now updates together with Phone Limiter. */
        @JavascriptInterface fun checkUpdate() { runOnUiThread { Updater.check(this@GyaanActivity, silent = false) } }
        @JavascriptInterface fun installUpdate(apk: String) { runOnUiThread { Updater.check(this@GyaanActivity, silent = false) } }
        /** Called by Gyaan whenever today's count changes: daily goal met -> tick habits named "gyaan…". */
        @JavascriptInterface fun goalProgress(done: Int, goal: Int) {
            if (goal <= 0 || done < goal) return
            runOnUiThread {
                val c = this@GyaanActivity
                var changed = false
                for (i in 0 until Habits.count(c)) {
                    if (Habits.name(c, i).contains("gyaan", ignoreCase = true) && !Habits.doneToday(c, i)) { Habits.setDoneToday(c, i, true); changed = true }
                }
                if (changed) { Badges.onHabitToggled(c); UsageService.refresh(c) }
            }
        }
        @JavascriptInterface fun share(text: String) {
            runOnUiThread {
                runCatching {
                    startActivity(Intent.createChooser(Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text), "Share idea"))
                }
            }
        }
    }

    private inner class Speech {
        @JavascriptInterface fun speak(text: String, code: String?, rate: Float) {
            if (!ttsReady) return
            runCatching {
                tts?.language = Locale(if (code.isNullOrEmpty()) "en" else code, "IN")
                tts?.setSpeechRate(rate)
                tts?.speak(text, TextToSpeech.QUEUE_FLUSH, null, "gyaan")
            }
        }
        @JavascriptInterface fun stop() { runCatching { tts?.stop() } }
    }
}
