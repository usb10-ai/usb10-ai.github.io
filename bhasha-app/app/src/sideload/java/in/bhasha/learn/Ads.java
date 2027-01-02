package in.bhasha.learn;

import android.app.Activity;
import android.view.View;
import android.widget.FrameLayout;

/** Website version: no ads. Same methods as the Google Play version's Ads class, all doing nothing. */
final class Ads {
    Ads(Activity act, FrameLayout slot) { slot.setVisibility(View.GONE); }
    void start() { }
    void setBannerVisible(boolean show) { }
    void lessonDone() { }
    String status() { return ""; }
    boolean privacyRequired() { return false; }
    void showPrivacy() { }
    void pause() { }
    void resume() { }
    void destroy() { }
}
