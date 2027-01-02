package in.bhasha.learn;

import android.app.Activity;
import android.app.AlertDialog;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.DialogInterface;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageInstaller;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.speech.RecognizerIntent;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.window.OnBackInvokedCallback;
import android.window.OnBackInvokedDispatcher;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.ByteArrayOutputStream;
import java.io.InputStreamReader;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.ArrayList;
import java.util.Locale;
import java.util.Set;

/**
 * Hosts the offline Mor Bhasha web app (assets/www) in a WebView.
 * - Pronunciation: Android's WebView has no Web Speech API, so the phone's TextToSpeech
 *   engine is exposed to the page as window.AndroidTTS.
 * - Updates: window.AndroidApp checks the published version.json, downloads the new APK
 *   inside the app and hands it to Android's package installer (window.bhashaUpdate callbacks).
 * - Ads (Google Play version only): see Ads.java in src/play; the website version's Ads does nothing.
 */
public class MainActivity extends Activity {
    private static final String SITE = "https://usb10-ai.github.io/bhasha/";
    private static final String ACTION_INSTALL_STATUS = "in.bhasha.learn.INSTALL_STATUS";
    private static final int REQ_SPEECH = 41;
    private static final String ASSET_WWW = "file:///android_asset/www/";
    /** "play" for the Google Play build (no self-updates), "sideload" for the APK on the website. */
    private static final boolean IS_PLAY = "play".equals(BuildConfig.STORE);
    /* Files that make up the web app; a "quick update" replaces these without reinstalling the APK. */
    private static final String[] WEB_FILES = { "index.html", "courses.js", "stories.js" };

    private WebView web;
    private Ads ads; // banner + lesson-end ads in the Google Play version; does nothing in the website version
    private TextToSpeech tts;
    private volatile boolean ttsReady = false;
    private volatile boolean downloading = false;
    private boolean checkedOnLaunch = false;
    private File pendingApk; // downloaded, waiting for "install unknown apps" permission
    private volatile boolean hotDownloading = false;

    private final BroadcastReceiver installStatus = new BroadcastReceiver() {
        @Override
        public void onReceive(Context c, Intent intent) {
            int status = intent.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE);
            if (status == PackageInstaller.STATUS_PENDING_USER_ACTION) {
                try { if (!InstallPrompt.show(MainActivity.this, intent)) js("onError", "Could not open the installer. You can also download the APK from " + SITE); }
                catch (Exception e) { js("onError", "Could not open the installer: " + e.getMessage()); }
            } else if (status == PackageInstaller.STATUS_SUCCESS) {
                js("onStatus", "Updated! Restart Mor Bhasha to use the new version.");
            } else if (status == PackageInstaller.STATUS_FAILURE_ABORTED) {
                js("onError", "Update cancelled. Tap Update now to try again.");
            } else {
                String msg = intent.getStringExtra(PackageInstaller.EXTRA_STATUS_MESSAGE);
                js("onError", "Install failed" + (msg != null ? ": " + msg : "") + ". You can also download the APK from " + SITE);
            }
        }
    };

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        // Android 15+ draws apps edge to edge: keep the page clear of the status bar, the
        // navigation bar, camera cut-outs and the keyboard by padding a frame around the WebView.
        final FrameLayout root = new FrameLayout(this);
        boolean night = (getResources().getConfiguration().uiMode & android.content.res.Configuration.UI_MODE_NIGHT_MASK) == android.content.res.Configuration.UI_MODE_NIGHT_YES;
        root.setBackgroundColor(night ? 0xFF171412 : 0xFFFBF8F3);
        // The page fills the screen; the ad banner (Play version, home screens only) sits underneath it.
        LinearLayout column = new LinearLayout(this);
        column.setOrientation(LinearLayout.VERTICAL);
        column.addView(web, new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f));
        FrameLayout adSlot = new FrameLayout(this);
        column.addView(adSlot, new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT));
        root.addView(column, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        ads = new Ads(this, adSlot);
        root.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
            @Override
            public WindowInsets onApplyWindowInsets(View v, WindowInsets insets) {
                if (Build.VERSION.SDK_INT >= 30) {
                    android.graphics.Insets b = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                    v.setPadding(b.left, b.top, b.right, b.bottom);
                } else {
                    v.setPadding(insets.getSystemWindowInsetLeft(), insets.getSystemWindowInsetTop(), insets.getSystemWindowInsetRight(), insets.getSystemWindowInsetBottom());
                }
                return insets;
            }
        });
        setContentView(root);

        // Android 13+ back gesture (required when targeting Android 16): the page handles Back first.
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, new OnBackInvokedCallback() {
                @Override public void onBackInvoked() { handleBack(); }
            });
        }

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setBuiltInZoomControls(false);
        s.setTextZoom(100);
        s.setMediaPlaybackRequiresUserGesture(false);

        web.addJavascriptInterface(new Speech(), "AndroidTTS");
        web.addJavascriptInterface(new AppBridge(), "AndroidApp");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, String url) {
                if (url.startsWith("file:///android_asset/")) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception ignored) { }
                return true;
            }

            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest req) {
                String u = req.getUrl().toString();
                if (!u.startsWith(ASSET_WWW)) return null;
                String name = u.substring(ASSET_WWW.length());
                int q = name.indexOf('?');
                if (q >= 0) name = name.substring(0, q);
                File f = hotFile(name);
                if (f == null) return null;
                try {
                    String mime = name.endsWith(".html") ? "text/html" : name.endsWith(".js") ? "application/javascript" : "text/plain";
                    return new WebResourceResponse(mime, "UTF-8", new FileInputStream(f));
                } catch (Exception e) { return null; }
            }

            @Override
            public void onPageFinished(WebView v, String url) {
                // Google Play delivers updates for the Play version; only the website version checks for them itself.
                if (!checkedOnLaunch && !IS_PLAY) { checkedOnLaunch = true; checkForUpdate(false); }
            }
        });
        web.setWebChromeClient(new WebChromeClient()); // shows the page's confirm() dialogs

        // Install results from our own updater (website version only). Only this app may send them:
        // not exported on Android 13+, and guarded by a signature permission on older versions.
        if (!IS_PLAY) {
            IntentFilter f = new IntentFilter(ACTION_INSTALL_STATUS);
            if (Build.VERSION.SDK_INT >= 33) registerReceiver(installStatus, f, Context.RECEIVER_NOT_EXPORTED);
            else registerReceiver(installStatus, f, getPackageName() + ".INSTALL_STATUS", null);
        }

        tts = new TextToSpeech(this, new TextToSpeech.OnInitListener() {
            @Override
            public void onInit(int status) {
                ttsReady = status == TextToSpeech.SUCCESS;
                notifyVoices();
            }
        });

        ads.start();

        if (state != null) web.restoreState(state);
        else web.loadUrl("file:///android_asset/www/index.html");
    }

    /** Calls window.bhashaUpdate[fn](arg) in the page; arg is passed as a JSON string literal or raw JSON. */
    private void js(final String fn, final String arg) { jsRaw(fn, JSONObject.quote(arg == null ? "" : arg)); }

    private void jsRaw(final String fn, final String rawArg) {
        runOnUiThread(new Runnable() {
            public void run() {
                if (web != null) web.evaluateJavascript("window.bhashaUpdate && window.bhashaUpdate." + fn + " && window.bhashaUpdate." + fn + "(" + rawArg + ")", null);
            }
        });
    }

    /** Tell the page to re-check which voices exist (after start-up, or after returning from TTS settings). */
    private void notifyVoices() {
        runOnUiThread(new Runnable() {
            public void run() {
                if (web != null) web.evaluateJavascript("window.bhashaVoicesReady && window.bhashaVoicesReady()", null);
            }
        });
    }

    /** Pause the background music when the app goes to the background, and resume it after. */
    private void appVisible(final boolean visible) {
        if (web != null) web.evaluateJavascript(visible ? "window.bhashaAppResumed && window.bhashaAppResumed()" : "window.bhashaAppPaused && window.bhashaAppPaused()", null);
    }

    @Override
    protected void onPause() {
        appVisible(false);
        ads.pause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        appVisible(true);
        ads.resume();
        if (ttsReady) notifyVoices();
        // Back from the "install unknown apps" settings screen with permission granted: continue the update.
        if (pendingApk != null && canInstall()) {
            File apk = pendingApk;
            pendingApk = null;
            install(apk);
        }
    }

    /** "Say this" exercise: Google's voice typing screen listens (so this app needs no microphone
        permission) and the page gets what it heard. */
    private void startListening(String lang, String prompt) {
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, lang);
        i.putExtra(RecognizerIntent.EXTRA_ONLY_RETURN_LANGUAGE_PREFERENCE, true);
        i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5);
        i.putExtra(RecognizerIntent.EXTRA_PROMPT, prompt);
        try { startActivityForResult(i, REQ_SPEECH); }
        catch (Exception e) { sendHeard(null); }
    }

    private void sendHeard(ArrayList<String> heard) {
        final String js = "window.bhashaHeard && window.bhashaHeard(" + (heard == null ? "null" : new JSONArray(heard).toString()) + ")";
        if (web != null) web.post(new Runnable() { public void run() { web.evaluateJavascript(js, null); } });
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode != REQ_SPEECH) return;
        ArrayList<String> heard = null;
        if (resultCode == RESULT_OK && data != null) heard = data.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS);
        sendHeard(heard);
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    public void onBackPressed() { handleBack(); }   // Android 12 and older

    /** Let the page handle Back first (leave a lesson, close a tab); exit only from the main screen. */
    private void handleBack() {
        web.evaluateJavascript("window.bhashaBack ? String(window.bhashaBack()) : 'false'", new ValueCallback<String>() {
            public void onReceiveValue(String handled) {
                if (handled == null || !handled.contains("true")) finish();
            }
        });
    }

    @Override
    protected void onDestroy() {
        try { unregisterReceiver(installStatus); } catch (Exception ignored) { }
        ads.destroy();
        if (tts != null) { tts.stop(); tts.shutdown(); }
        super.onDestroy();
    }

    /* ---------------- Updates ---------------- */

    private long installedCode() {
        try {
            PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
            return Build.VERSION.SDK_INT >= 28 ? pi.getLongVersionCode() : pi.versionCode;
        } catch (Exception e) { return 0; }
    }

    private String installedName() {
        try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionName; }
        catch (Exception e) { return "?"; }
    }

    /* ---------- Quick updates: new web files without reinstalling ---------- */
    private SharedPreferences prefs() { return getSharedPreferences("bhasha", MODE_PRIVATE); }
    private File hotDir() { return new File(getFilesDir(), "www"); }
    /** Version code of the downloaded web files, if they are newer than the installed APK; else 0. */
    private long hotCode() {
        long c = prefs().getLong("webCode", 0);
        return c > installedCode() ? c : 0;
    }
    private File hotFile(String name) {
        if (hotCode() == 0) return null;
        for (String w : WEB_FILES) if (w.equals(name)) { File f = new File(hotDir(), name); return f.exists() ? f : null; }
        return null;
    }
    /** Fingerprint of the native (Java) part this APK was built with; written into the assets by the build. */
    private String nativeId() {
        try {
            BufferedReader r = new BufferedReader(new InputStreamReader(getAssets().open("www/native.txt")));
            String line = r.readLine();
            r.close();
            return line == null ? "" : line.trim();
        } catch (Exception e) { return ""; }
    }
    /** Download the new web files into a temporary folder, then swap them in. */
    private void downloadHot(final JSONObject v) {
        if (hotDownloading) return;
        hotDownloading = true;
        new Thread(new Runnable() {
            public void run() {
                File tmp = new File(getFilesDir(), "www-new");
                try {
                    deleteDir(tmp);
                    tmp.mkdirs();
                    for (String name : WEB_FILES) {
                        HttpURLConnection c = open(SITE + name + "?t=" + System.currentTimeMillis());
                        if (c.getResponseCode() != 200) throw new Exception(name + ": server replied " + c.getResponseCode());
                        InputStream in = c.getInputStream();
                        OutputStream os = new FileOutputStream(new File(tmp, name));
                        byte[] b = new byte[65536];
                        int n;
                        long total = 0;
                        while ((n = in.read(b)) > 0) { os.write(b, 0, n); total += n; }
                        os.close();
                        in.close();
                        if (total < 100) throw new Exception(name + " looks empty");
                    }
                    File dir = hotDir();
                    deleteDir(dir);
                    if (!tmp.renameTo(dir)) throw new Exception("could not save the update");
                    prefs().edit().putLong("webCode", v.optLong("code", 0)).putString("webName", v.optString("name", "")).apply();
                    jsRaw("onHotReady", v.toString());
                } catch (Exception e) {
                    deleteDir(tmp);
                    js("onError", "Couldn't download the update: " + e.getMessage());
                } finally {
                    hotDownloading = false;
                }
            }
        }).start();
    }
    private static void deleteDir(File d) {
        if (d == null || !d.exists()) return;
        File[] kids = d.listFiles();
        if (kids != null) for (File k : kids) { if (k.isDirectory()) deleteDir(k); else k.delete(); }
        d.delete();
    }

    private static HttpURLConnection open(String url) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(15000);
        c.setReadTimeout(30000);
        c.setUseCaches(false);
        c.setInstanceFollowRedirects(true);
        return c;
    }

    /** Fetch version.json; tell the page whether a newer APK exists. Quiet on errors unless manual. */
    private void checkForUpdate(final boolean manual) {
        new Thread(new Runnable() {
            public void run() {
                try {
                    HttpURLConnection c = open(SITE + "version.json?t=" + System.currentTimeMillis());
                    if (c.getResponseCode() != 200) throw new Exception("server replied " + c.getResponseCode());
                    InputStream in = c.getInputStream();
                    ByteArrayOutputStream buf = new ByteArrayOutputStream();
                    byte[] b = new byte[4096];
                    int n;
                    while ((n = in.read(b)) > 0) buf.write(b, 0, n);
                    in.close();
                    JSONObject v = new JSONObject(buf.toString("UTF-8"));
                    long code = v.optLong("code", 0);
                    long have = Math.max(installedCode(), prefs().getLong("webCode", 0));
                    String nat = nativeId();
                    boolean quick = !nat.isEmpty() && nat.equals(v.optString("native", ""));
                    if (code > have && quick) { v.put("quick", true); jsRaw("onAvailable", v.toString()); downloadHot(v); }
                    else if (code > installedCode() && !quick) { v.put("quick", false); jsRaw("onAvailable", v.toString()); }
                    else if (manual) jsRaw("onNone", "null");
                } catch (Exception e) {
                    if (manual) js("onError", "Couldn't check for updates. Are you online?");
                }
            }
        }).start();
    }

    /** Download the APK into the app's cache with progress, then install it. */
    private void downloadUpdate(final String apkName) {
        if (downloading) return;
        downloading = true;
        new Thread(new Runnable() {
            public void run() {
                File out = new File(getCacheDir(), "bhasha-update.apk");
                try {
                    HttpURLConnection c = open(SITE + (apkName == null || apkName.isEmpty() ? "Bhasha.apk" : apkName) + "?t=" + System.currentTimeMillis());
                    if (c.getResponseCode() != 200) throw new Exception("server replied " + c.getResponseCode());
                    long total = c.getContentLength();
                    InputStream in = c.getInputStream();
                    OutputStream os = new FileOutputStream(out);
                    byte[] b = new byte[65536];
                    long done = 0;
                    int n, last = -1;
                    while ((n = in.read(b)) > 0) {
                        os.write(b, 0, n);
                        done += n;
                        int pct = total > 0 ? (int) (done * 100 / total) : -1;
                        if (pct != last) { last = pct; jsRaw("onProgress", String.valueOf(pct)); }
                    }
                    os.close();
                    in.close();
                    if (total > 0 && done != total) throw new Exception("download incomplete");
                    js("onStatus", "Download complete. Opening the installer…");
                    runOnUiThread(new Runnable() { public void run() { install(out); } });
                } catch (Exception e) {
                    js("onError", "Download failed: " + e.getMessage() + ". Check your connection and try again.");
                } finally {
                    downloading = false;
                }
            }
        }).start();
    }

    private boolean canInstall() {
        return Build.VERSION.SDK_INT < 26 || getPackageManager().canRequestPackageInstalls();
    }

    private void install(final File apk) {
        if (!canInstall()) {
            pendingApk = apk;
            new AlertDialog.Builder(this)
                .setTitle("Allow updates")
                .setMessage("To update itself, Mor Bhasha needs permission to install apps. On the next screen, turn on \"Allow from this source\", then come back.")
                .setNegativeButton("Not now", new DialogInterface.OnClickListener() {
                    public void onClick(DialogInterface d, int w) { pendingApk = null; js("onError", "Update paused. Tap Update now when you're ready."); }
                })
                .setPositiveButton("Open settings", new DialogInterface.OnClickListener() {
                    public void onClick(DialogInterface d, int w) {
                        try {
                            startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName())));
                        } catch (Exception e) { js("onError", "Couldn't open settings: " + e.getMessage()); }
                    }
                })
                .show();
            return;
        }
        try {
            PackageInstaller pi = getPackageManager().getPackageInstaller();
            PackageInstaller.SessionParams params = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
            params.setAppPackageName(getPackageName());
            int id = pi.createSession(params);
            PackageInstaller.Session session = pi.openSession(id);
            InputStream in = new FileInputStream(apk);
            OutputStream out = session.openWrite("bhasha", 0, apk.length());
            byte[] b = new byte[65536];
            int n;
            while ((n = in.read(b)) > 0) out.write(b, 0, n);
            session.fsync(out);
            out.close();
            in.close();
            int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0);
            PendingIntent done = PendingIntent.getBroadcast(this, id, new Intent(ACTION_INSTALL_STATUS).setPackage(getPackageName()), flags);
            session.commit(done.getIntentSender());
            session.close();
        } catch (Exception e) {
            js("onError", "Install failed: " + e.getMessage());
        }
    }

    private class AppBridge {
        @JavascriptInterface public String versionName() {
            String w = prefs().getString("webName", "");
            return hotCode() > 0 && !w.isEmpty() ? w : installedName();
        }
        @JavascriptInterface public void reload() {
            runOnUiThread(new Runnable() { public void run() { web.clearCache(false); web.reload(); } });
        }
        @JavascriptInterface public String versionCode() { return String.valueOf(installedCode()); }
        @JavascriptInterface public String store() { return BuildConfig.STORE; }
        @JavascriptInterface public void checkUpdate() { if (!IS_PLAY) checkForUpdate(true); }
        @JavascriptInterface public void installUpdate(String apkName) { if (!IS_PLAY) downloadUpdate(apkName); }
        /* Ads (Google Play version only; no-ops in the website version). */
        @JavascriptInterface public void adBanner(boolean show) { ads.setBannerVisible(show); }
        @JavascriptInterface public void adLessonDone() { ads.lessonDone(); }
        @JavascriptInterface public String adStatus() { return ads.status(); }
        @JavascriptInterface public boolean canListen() {
            return new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).resolveActivity(getPackageManager()) != null;
        }
        @JavascriptInterface public void listen(final String lang, final String prompt) {
            runOnUiThread(new Runnable() { public void run() { startListening(lang, prompt); } });
        }
        @JavascriptInterface public boolean adPrivacyRequired() { return ads.privacyRequired(); }
        @JavascriptInterface public void adPrivacy() { ads.showPrivacy(); }
    }

    /* ---------------- Speech ---------------- */

    private static Locale localeFor(String code) { return new Locale(code, "IN"); }

    private class Speech {
        /** Name of an installed voice for the language code ("te", "or"), or "" if none is usable. */
        @JavascriptInterface
        public String voiceName(String code) {
            if (!ttsReady) return "";
            try {
                Locale loc = localeFor(code);
                int r = tts.isLanguageAvailable(loc);
                if (r < TextToSpeech.LANG_AVAILABLE) return "";
                Set<Voice> vs = tts.getVoices();
                if (vs != null) {
                    for (Voice v : vs) {
                        if (code.equals(v.getLocale().getLanguage())
                                && !v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) {
                            return loc.getDisplayLanguage(loc) + " · " + (v.isNetworkConnectionRequired() ? "online voice" : "on-device voice");
                        }
                    }
                }
                return loc.getDisplayLanguage(loc) + " voice";
            } catch (Exception e) {
                return "";
            }
        }

        @JavascriptInterface
        public void speak(String text, String code, float rate) {
            if (!ttsReady) return;
            try {
                tts.setLanguage(localeFor(code));
                tts.setSpeechRate(rate);
                tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "bhasha");
            } catch (Exception ignored) { }
        }

        /** Open Android's text-to-speech settings so the learner can install a Telugu or Odia voice. */
        @JavascriptInterface
        public void openSettings() {
            runOnUiThread(new Runnable() {
                public void run() {
                    try {
                        startActivity(new Intent("com.android.settings.TTS_SETTINGS").addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
                    } catch (Exception e) {
                        try { startActivity(new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA)); } catch (Exception ignored) { }
                    }
                }
            });
        }
    }
}
