package in.dhun.music;

import android.Manifest;
import android.app.Activity;
import android.content.ClipData;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;

import org.json.JSONObject;
import java.lang.ref.WeakReference;

/**
 * Hosts the Dhun web app (assets/www) in a WebView.
 * The page is served from https://appassets.androidplatform.net/ (intercepted below) rather than file://,
 * so IndexedDB, fetch() to the Internet Archive and fonts behave exactly as on the website.
 * While music plays, PlaybackService keeps the app alive in the background with a media notification.
 */
public class MainActivity extends Activity {
    static final String HOST = "appassets.androidplatform.net";
    private static final int PICK_AUDIO = 7;
    private static WeakReference<MainActivity> current = new WeakReference<>(null);

    private WebView web;
    private ValueCallback<Uri[]> pickCallback;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        current = new WeakReference<>(this);
        web = new WebView(this);
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        s.setAllowFileAccess(false);
        // Many radio stations only stream over plain http.
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);

        web.addJavascriptInterface(new Bridge(), "DhunAndroid");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (!HOST.equals(u.getHost())) return null;
                String path = u.getPath();
                if (path == null || path.equals("/") || path.isEmpty()) path = "/index.html";
                try {
                    InputStream in = getAssets().open("www" + path);
                    return new WebResourceResponse(mime(path), "utf-8", in);
                } catch (Exception e) {
                    return new WebResourceResponse("text/plain", "utf-8", 404, "Not found", new java.util.HashMap<String, String>(), null);
                }
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (HOST.equals(u.getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) { }
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (pickCallback != null) pickCallback.onReceiveValue(null);
                pickCallback = cb;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("audio/*");
                i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                try {
                    startActivityForResult(Intent.createChooser(i, "Add music"), PICK_AUDIO);
                } catch (Exception e) {
                    pickCallback = null;
                    return false;
                }
                return true;
            }
        });

        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 1);
        }

        if (state != null) web.restoreState(state);
        else web.loadUrl("https://" + HOST + "/index.html");
    }

    private static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "application/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".json")) return "application/json";
        return "application/octet-stream";
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req != PICK_AUDIO || pickCallback == null) return;
        Uri[] out = null;
        if (res == RESULT_OK && data != null) {
            ClipData clip = data.getClipData();
            if (clip != null && clip.getItemCount() > 0) {
                out = new Uri[clip.getItemCount()];
                for (int k = 0; k < out.length; k++) out[k] = clip.getItemAt(k).getUri();
            } else if (data.getData() != null) {
                out = new Uri[]{data.getData()};
            }
        }
        pickCallback.onReceiveValue(out);
        pickCallback = null;
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    public void onBackPressed() {
        // The page closes the player, menus or sub-pages first; leaving the home screen sends the app to the
        // background (music keeps playing) instead of closing it.
        web.evaluateJavascript("window.dhunBack ? String(window.dhunBack()) : 'false'", new ValueCallback<String>() {
            public void onReceiveValue(String handled) {
                if (handled == null || !handled.contains("true")) moveTaskToBack(true);
            }
        });
    }

    @Override
    protected void onDestroy() {
        stopService(new Intent(this, PlaybackService.class));
        if (web != null) web.destroy();
        super.onDestroy();
    }

    /** Called by the notification's buttons. */
    static void command(final String cmd) {
        final MainActivity a = current.get();
        if (a == null || a.web == null) return;
        a.runOnUiThread(new Runnable() {
            public void run() { a.web.evaluateJavascript("window.dhunCmd && window.dhunCmd('" + cmd + "')", null); }
        });
    }

    /* ---------- radio recording: copies the station's stream into Music/Dhun ---------- */
    private volatile boolean recStop = false;
    private Thread recThread;
    private static final long REC_MAX = 400L * 1024 * 1024;

    private void record(String url, String baseName) {
        HttpURLConnection c = null;
        OutputStream out = null;
        Uri item = null;
        File file = null;
        long total = 0;
        String err = null;
        try {
            URL u = new URL(url);
            for (int hop = 0; ; hop++) {
                c = (HttpURLConnection) u.openConnection();
                c.setInstanceFollowRedirects(false);
                c.setConnectTimeout(15000);
                c.setReadTimeout(30000);
                c.setRequestProperty("User-Agent", "Dhun/1.0 (Android)");
                int code = c.getResponseCode();
                String loc = c.getHeaderField("Location");
                if (code >= 300 && code < 400 && loc != null && hop < 5) { u = new URL(u, loc); c.disconnect(); continue; }
                if (code != 200) throw new Exception("the station answered " + code);
                break;
            }
            String type = c.getContentType() == null ? "audio/mpeg" : c.getContentType().toLowerCase();
            String ext = type.contains("aac") || type.contains("mp4") ? ".aac" : type.contains("ogg") || type.contains("opus") ? ".ogg" : type.contains("flac") ? ".flac" : ".mp3";
            String mime = ext.equals(".aac") ? "audio/aac" : ext.equals(".ogg") ? "audio/ogg" : ext.equals(".flac") ? "audio/flac" : "audio/mpeg";
            String name = baseName.replaceAll("[\\\\/:*?\"<>|]", " ").trim() + ext;
            if (Build.VERSION.SDK_INT >= 29) {
                ContentValues v = new ContentValues();
                v.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
                v.put(MediaStore.MediaColumns.MIME_TYPE, mime);
                v.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_MUSIC + "/Dhun");
                v.put(MediaStore.MediaColumns.IS_PENDING, 1);
                item = getContentResolver().insert(MediaStore.Audio.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY), v);
                if (item == null) throw new Exception("couldn't create the file");
                out = getContentResolver().openOutputStream(item);
            } else {
                File dir = new File(getExternalFilesDir(Environment.DIRECTORY_MUSIC), "Dhun");
                dir.mkdirs();
                file = new File(dir, name);
                out = new FileOutputStream(file);
            }
            InputStream in = c.getInputStream();
            byte[] buf = new byte[16384];
            int n;
            while (!recStop && (n = in.read(buf)) > 0) {
                out.write(buf, 0, n);
                total += n;
                if (total > REC_MAX) break;
            }
        } catch (Exception e) {
            err = e.getMessage() == null ? e.toString() : e.getMessage();
        } finally {
            try { if (out != null) out.close(); } catch (Exception ignored) { }
            if (c != null) c.disconnect();
        }
        if (item != null) {
            try {
                if (total > 0) {
                    ContentValues v = new ContentValues();
                    v.put(MediaStore.MediaColumns.IS_PENDING, 0);
                    getContentResolver().update(item, v, null, null);
                } else getContentResolver().delete(item, null, null);
            } catch (Exception ignored) { }
        } else if (file != null && total == 0) file.delete();
        String where = item != null ? "Music/Dhun" : file != null ? file.getParent() : "";
        final String js = "window.dhunRecDone && window.dhunRecDone(" + (total > 0) + "," + JSONObject.quote(where) + "," + total + ","
                + JSONObject.quote(err == null ? "" : err) + ")";
        runOnUiThread(new Runnable() {
            public void run() { if (web != null) web.evaluateJavascript(js, null); }
        });
    }

    private class Bridge {
        /** Starts recording a radio stream; returns "" on success or a reason. */
        @JavascriptInterface
        public String recordStart(final String url, final String name) {
            if (recThread != null && recThread.isAlive()) return "a recording is already running";
            recStop = false;
            recThread = new Thread(new Runnable() {
                public void run() { record(url, name); }
            }, "dhun-record");
            recThread.start();
            return "";
        }

        @JavascriptInterface
        public void recordStop() { recStop = true; }

        /** The page reports playback state; the service shows it in the notification. */
        @JavascriptInterface
        public void state(boolean playing, String title, String artist) {
            Intent i = new Intent(MainActivity.this, PlaybackService.class);
            i.setAction(PlaybackService.ACTION_STATE);
            i.putExtra("playing", playing);
            i.putExtra("title", title == null ? "" : title);
            i.putExtra("artist", artist == null ? "" : artist);
            try {
                if (playing && !PlaybackService.running && Build.VERSION.SDK_INT >= 26) startForegroundService(i);
                else if (playing || PlaybackService.running) startService(i);
            } catch (Exception ignored) { }
        }
    }
}
