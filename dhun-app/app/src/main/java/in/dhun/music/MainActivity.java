package in.dhun.music;

import android.Manifest;
import android.app.Activity;
import android.app.DownloadManager;
import android.content.ClipData;
import android.content.ContentValues;
import android.database.Cursor;
import android.media.RingtoneManager;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.provider.Settings;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.ByteArrayOutputStream;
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
    protected void onResume() {
        super.onResume();
        if (web != null) web.evaluateJavascript("window.dhunResume && window.dhunResume()", null);
    }

    private void js(final String code) {
        runOnUiThread(new Runnable() {
            public void run() { if (web != null) web.evaluateJavascript(code, null); }
        });
    }

    /* ---------- in-app updates: version.json on the website says which build is newest ---------- */
    private void fetchText(String url) {
        HttpURLConnection c = null;
        try {
            URL u = new URL(url);
            for (int hop = 0; ; hop++) {
                c = (HttpURLConnection) u.openConnection();
                c.setInstanceFollowRedirects(false);
                c.setUseCaches(false);
                c.setConnectTimeout(15000);
                c.setReadTimeout(15000);
                int code = c.getResponseCode();
                String loc = c.getHeaderField("Location");
                if (code >= 300 && code < 400 && loc != null && hop < 5) { u = new URL(u, loc); c.disconnect(); continue; }
                if (code != 200) throw new Exception("server answered " + code);
                break;
            }
            InputStream in = c.getInputStream();
            ByteArrayOutputStream bo = new ByteArrayOutputStream();
            byte[] buf = new byte[8192];
            int n;
            while ((n = in.read(buf)) > 0 && bo.size() < 200000) bo.write(buf, 0, n);
            js("window.dhunUpdateInfo && window.dhunUpdateInfo(" + JSONObject.quote(bo.toString("UTF-8")) + ", '')");
        } catch (Exception e) {
            js("window.dhunUpdateInfo && window.dhunUpdateInfo('', " + JSONObject.quote(e.getMessage() == null ? e.toString() : e.getMessage()) + ")");
        } finally {
            if (c != null) c.disconnect();
        }
    }

    private void downloadAndInstall(String apkUrl, String version) {
        try {
            File dir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
            String name = "Dhun-" + version.replaceAll("[^0-9A-Za-z.]", "") + ".apk";
            File[] old = dir == null ? null : dir.listFiles();
            if (old != null) for (File f : old) if (f.getName().startsWith("Dhun-")) f.delete();
            DownloadManager dm = (DownloadManager) getSystemService(DOWNLOAD_SERVICE);
            DownloadManager.Request r = new DownloadManager.Request(Uri.parse(apkUrl))
                    .setTitle("Dhun update " + version)
                    .setMimeType("application/vnd.android.package-archive")
                    .setDestinationInExternalFilesDir(this, Environment.DIRECTORY_DOWNLOADS, name)
                    .setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE);
            long id = dm.enqueue(r);
            while (true) {
                Thread.sleep(400);
                Cursor cur = dm.query(new DownloadManager.Query().setFilterById(id));
                if (cur == null || !cur.moveToFirst()) { if (cur != null) cur.close(); throw new Exception("download cancelled"); }
                int status = cur.getInt(cur.getColumnIndexOrThrow(DownloadManager.COLUMN_STATUS));
                long got = cur.getLong(cur.getColumnIndexOrThrow(DownloadManager.COLUMN_BYTES_DOWNLOADED_SO_FAR));
                long all = cur.getLong(cur.getColumnIndexOrThrow(DownloadManager.COLUMN_TOTAL_SIZE_BYTES));
                int reason = cur.getInt(cur.getColumnIndexOrThrow(DownloadManager.COLUMN_REASON));
                cur.close();
                if (status == DownloadManager.STATUS_SUCCESSFUL) break;
                if (status == DownloadManager.STATUS_FAILED) throw new Exception("download failed (" + reason + ")");
                js("window.dhunUpdateProgress && window.dhunUpdateProgress(" + (all > 0 ? (int) (got * 100 / all) : -1) + ")");
            }
            js("window.dhunUpdateProgress && window.dhunUpdateProgress(100)");
            Uri apk = dm.getUriForDownloadedFile(id);
            if (apk == null) throw new Exception("downloaded file not found");
            Intent i = new Intent(Intent.ACTION_VIEW)
                    .setDataAndType(apk, "application/vnd.android.package-archive")
                    .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(i);
            js("window.dhunUpdateState && window.dhunUpdateState('installing', '')");
        } catch (Exception e) {
            js("window.dhunUpdateState && window.dhunUpdateState('error', " + JSONObject.quote(e.getMessage() == null ? e.toString() : e.getMessage()) + ")");
        }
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

    /* ---------- ringtone maker: save a trimmed clip into the phone's sounds and set it as default ---------- */
    private File ringTmp;
    private OutputStream ringOut;
    private String ringFile = "Ringtone.wav";

    private static int ringKind(String type) {
        if ("notification".equals(type)) return RingtoneManager.TYPE_NOTIFICATION;
        if ("alarm".equals(type)) return RingtoneManager.TYPE_ALARM;
        return RingtoneManager.TYPE_RINGTONE;
    }

    private static String ringDir(String type) {
        if ("notification".equals(type)) return Environment.DIRECTORY_NOTIFICATIONS;
        if ("alarm".equals(type)) return Environment.DIRECTORY_ALARMS;
        return Environment.DIRECTORY_RINGTONES;
    }

    private String ringSave(String type, String title) throws Exception {
        String dir = ringDir(type);
        ContentValues v = new ContentValues();
        v.put(MediaStore.MediaColumns.DISPLAY_NAME, ringFile);
        v.put(MediaStore.MediaColumns.TITLE, title);
        v.put(MediaStore.MediaColumns.MIME_TYPE, "audio/wav");
        v.put(MediaStore.Audio.AudioColumns.ARTIST, "Dhun");
        v.put(MediaStore.Audio.AudioColumns.IS_RINGTONE, "ringtone".equals(type) || "save".equals(type));
        v.put(MediaStore.Audio.AudioColumns.IS_NOTIFICATION, "notification".equals(type));
        v.put(MediaStore.Audio.AudioColumns.IS_ALARM, "alarm".equals(type));
        v.put(MediaStore.Audio.AudioColumns.IS_MUSIC, false);
        Uri item;
        if (Build.VERSION.SDK_INT >= 29) {
            v.put(MediaStore.MediaColumns.RELATIVE_PATH, dir + "/Dhun");
            v.put(MediaStore.MediaColumns.IS_PENDING, 1);
            item = getContentResolver().insert(MediaStore.Audio.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY), v);
            if (item == null) throw new Exception("couldn't create the file");
            copy(ringTmp, getContentResolver().openOutputStream(item));
            ContentValues done = new ContentValues();
            done.put(MediaStore.MediaColumns.IS_PENDING, 0);
            getContentResolver().update(item, done, null, null);
        } else {
            File folder = new File(Environment.getExternalStoragePublicDirectory(dir), "Dhun");
            folder.mkdirs();
            File out = new File(folder, ringFile);
            copy(ringTmp, new FileOutputStream(out));
            v.put(MediaStore.MediaColumns.DATA, out.getAbsolutePath());
            Uri table = MediaStore.Audio.Media.getContentUriForPath(out.getAbsolutePath());
            getContentResolver().delete(table, MediaStore.MediaColumns.DATA + "=?", new String[]{out.getAbsolutePath()});
            item = getContentResolver().insert(table, v);
            if (item == null) throw new Exception("couldn't register the file");
        }
        return item.toString();
    }

    private static void copy(File from, OutputStream to) throws Exception {
        InputStream in = new FileInputStream(from);
        try {
            byte[] buf = new byte[65536];
            int n;
            while ((n = in.read(buf)) > 0) to.write(buf, 0, n);
        } finally {
            in.close();
            to.close();
        }
    }

    private String ringSetDefaultNow(String uri, String type) {
        try {
            if (Build.VERSION.SDK_INT >= 23 && !Settings.System.canWrite(this)) {
                Intent i = new Intent(Settings.ACTION_MANAGE_WRITE_SETTINGS, Uri.parse("package:" + getPackageName()));
                startActivity(i);
                return new JSONObject().put("saved", true).put("uri", uri).put("needPermission", "write-settings").toString();
            }
            RingtoneManager.setActualDefaultRingtoneUri(this, ringKind(type), Uri.parse(uri));
            return new JSONObject().put("saved", true).put("set", true).put("uri", uri).toString();
        } catch (Exception e) {
            return "{\"error\":" + JSONObject.quote(e.getMessage() == null ? e.toString() : e.getMessage()) + "}";
        }
    }

    private class Bridge {
        /** Ringtone maker: start a new file; the page then sends the WAV in base64 chunks. Returns "" or an error. */
        @JavascriptInterface
        public String ringBegin(String name) {
            try {
                if (ringOut != null) try { ringOut.close(); } catch (Exception ignored) { }
                ringFile = (name == null || name.trim().isEmpty() ? "Ringtone.wav" : name.replaceAll("[\\\\/:*?\"<>|]", " ").trim());
                ringTmp = new File(getCacheDir(), "ringtone.tmp");
                ringOut = new FileOutputStream(ringTmp);
                return "";
            } catch (Exception e) { return e.toString(); }
        }

        @JavascriptInterface
        public String ringChunk(String b64) {
            try { ringOut.write(Base64.decode(b64, Base64.DEFAULT)); return ""; } catch (Exception e) { return e.toString(); }
        }

        /** type: ringtone | notification | alarm | save (only add it to the phone's sounds). Returns JSON. */
        @JavascriptInterface
        public String ringFinish(String type, String title) {
            try {
                ringOut.close();
                ringOut = null;
                if (Build.VERSION.SDK_INT < 29 && checkSelfPermission(Manifest.permission.WRITE_EXTERNAL_STORAGE) != PackageManager.PERMISSION_GRANTED) {
                    requestPermissions(new String[]{Manifest.permission.WRITE_EXTERNAL_STORAGE}, 2);
                    return "{\"error\":\"storage-permission\"}";
                }
                String uri = ringSave(type, title == null ? "Ringtone" : title);
                ringTmp.delete();
                if ("save".equals(type)) {
                    return new JSONObject().put("saved", true).put("uri", uri).put("where", ringDir(type) + "/Dhun").toString();
                }
                return ringSetDefaultNow(uri, type);
            } catch (Exception e) {
                return "{\"error\":" + JSONObject.quote(e.getMessage() == null ? e.toString() : e.getMessage()) + "}";
            }
        }

        /** Called again after the person allowed "Modify system settings". */
        @JavascriptInterface
        public String ringSetDefault(String uri, String type) { return ringSetDefaultNow(uri, type); }

        @JavascriptInterface
        public boolean canWriteSettings() { return Build.VERSION.SDK_INT < 23 || Settings.System.canWrite(MainActivity.this); }

        @JavascriptInterface
        public int versionCode() {
            try {
                if (Build.VERSION.SDK_INT >= 28) return (int) getPackageManager().getPackageInfo(getPackageName(), 0).getLongVersionCode();
                return getPackageManager().getPackageInfo(getPackageName(), 0).versionCode;
            } catch (Exception e) { return 0; }
        }

        @JavascriptInterface
        public String versionName() {
            try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionName; } catch (Exception e) { return ""; }
        }

        /** Fetches version.json; the answer arrives in window.dhunUpdateInfo(text, error). */
        @JavascriptInterface
        public void checkUpdate(final String url) {
            new Thread(new Runnable() { public void run() { fetchText(url); } }, "dhun-update-check").start();
        }

        /** True when Android lets Dhun install its own update (the "Install unknown apps" switch). */
        @JavascriptInterface
        public boolean canInstall() {
            return Build.VERSION.SDK_INT < 26 || getPackageManager().canRequestPackageInstalls();
        }

        /** Downloads the new APK and opens Android's installer; progress arrives in window.dhunUpdateProgress(pct). */
        @JavascriptInterface
        public void installUpdate(final String apkUrl, final String version) {
            if (!canInstall()) {
                try {
                    startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName())));
                } catch (Exception ignored) { }
                js("window.dhunUpdateState && window.dhunUpdateState('permission', '')");
                return;
            }
            new Thread(new Runnable() { public void run() { downloadAndInstall(apkUrl, version); } }, "dhun-update").start();
        }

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
