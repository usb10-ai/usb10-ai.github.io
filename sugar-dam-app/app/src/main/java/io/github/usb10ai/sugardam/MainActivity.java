package io.github.usb10ai.sugardam;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.WindowInsets;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

/** Shows the offline Sugar Dam game (assets/www) in a full-screen WebView. */
public class MainActivity extends Activity {
    private WebView web;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.setBackgroundColor(0xFF430A29);
        web.setOverScrollMode(WebView.OVER_SCROLL_NEVER);

        // Android 15+ draws edge to edge: pad around the system bars and camera cut-outs.
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(0xFF430A29);
        root.addView(web, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        root.setOnApplyWindowInsetsListener((v, insets) -> {
            if (Build.VERSION.SDK_INT >= 30) {
                Insets b = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                v.setPadding(b.left, b.top, b.right, b.bottom);
            } else {
                v.setPadding(insets.getSystemWindowInsetLeft(), insets.getSystemWindowInsetTop(), insets.getSystemWindowInsetRight(), insets.getSystemWindowInsetBottom());
            }
            return insets;
        });
        setContentView(root);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);   // remembers the unlocked level and the sound setting
        s.setAllowFileAccess(true);
        s.setTextZoom(100);
        s.setMediaPlaybackRequiresUserGesture(false);

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
                Uri u = req.getUrl();
                if ("https".equals(u.getScheme())) {   // the privacy policy opens in the browser
                    try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (ActivityNotFoundException ignored) { }
                }
                return true;
            }

            @Override
            public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail detail) {
                recreate();   // Android reclaimed the page's memory: start the game again instead of crashing
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage m) {
                android.util.Log.println(m.messageLevel() == ConsoleMessage.MessageLevel.ERROR ? android.util.Log.ERROR : android.util.Log.INFO,
                        "SugarDam", m.message() + " (line " + m.lineNumber() + ")");
                return true;
            }
        });
        web.addJavascriptInterface(new Object() {   // each game has its own colour around the screen edges
            @JavascriptInterface
            public void setColor(String hex) {
                final int c;
                try { c = Color.parseColor(hex); } catch (IllegalArgumentException e) { return; }
                runOnUiThread(() -> { root.setBackgroundColor(c); web.setBackgroundColor(c); });
            }
        }, "AndroidApp");
        web.loadUrl("file:///android_asset/www/index.html");
    }

    @Override protected void onPause() { super.onPause(); web.onPause(); web.pauseTimers(); }

    @Override protected void onResume() { super.onResume(); web.resumeTimers(); web.onResume(); }

    @Override protected void onDestroy() {
        ((FrameLayout) web.getParent()).removeView(web);
        web.destroy();
        super.onDestroy();
    }
}
