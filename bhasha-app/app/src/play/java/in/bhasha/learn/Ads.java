package in.bhasha.learn;

import android.app.Activity;
import android.util.DisplayMetrics;
import android.view.Gravity;
import android.view.View;
import android.widget.FrameLayout;

import com.google.android.gms.ads.AdError;
import com.google.android.gms.ads.AdListener;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.AdSize;
import com.google.android.gms.ads.AdView;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.RequestConfiguration;
import com.google.android.gms.ads.interstitial.InterstitialAd;
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback;
import com.google.android.ump.ConsentInformation;
import com.google.android.ump.ConsentRequestParameters;
import com.google.android.ump.UserMessagingPlatform;

import java.util.concurrent.atomic.AtomicBoolean;

/**
 * Google Play version: AdMob ads.
 * - A banner under the page on the home screens only (the page says when, via setBannerVisible).
 * - One full-screen ad after a finished lesson, at most every 3 minutes and never in the first 3 minutes.
 * - Google's consent form (UMP) is shown first where the law requires it (EEA, UK, Switzerland).
 */
final class Ads {
    private static final long FULL_SCREEN_GAP_MS = 3 * 60 * 1000;

    private final Activity act;
    private final FrameLayout slot;
    private final AtomicBoolean started = new AtomicBoolean(false);
    private ConsentInformation consent;
    private AdView banner;
    private boolean bannerLoaded = false;
    private boolean wantBanner = false;
    private InterstitialAd fullScreen;
    private long lastFullScreen = System.currentTimeMillis();

    Ads(Activity act, FrameLayout slot) {
        this.act = act;
        this.slot = slot;
        slot.setVisibility(View.GONE);
    }

    void start() {
        consent = UserMessagingPlatform.getConsentInformation(act);
        consent.requestConsentInfoUpdate(act, new ConsentRequestParameters.Builder().build(),
            () -> UserMessagingPlatform.loadAndShowConsentFormIfRequired(act, formError -> {
                if (consent.canRequestAds()) init();
            }),
            requestError -> { if (consent.canRequestAds()) init(); });
        // Consent already given in an earlier session: start loading straight away.
        if (consent.canRequestAds()) init();
    }

    private void init() {
        if (!started.compareAndSet(false, true)) return;
        MobileAds.setRequestConfiguration(MobileAds.getRequestConfiguration().toBuilder()
            .setMaxAdContentRating(RequestConfiguration.MAX_AD_CONTENT_RATING_PG)
            .build());
        new Thread(() -> MobileAds.initialize(act, status -> act.runOnUiThread(() -> {
            loadBanner();
            loadFullScreen();
        }))).start();
    }

    private void loadBanner() {
        if (act.isFinishing() || banner != null) return;
        banner = new AdView(act);
        banner.setAdUnitId(BuildConfig.ADMOB_BANNER_ID);
        DisplayMetrics dm = act.getResources().getDisplayMetrics();
        banner.setAdSize(AdSize.getCurrentOrientationAnchoredAdaptiveBannerAdSize(act, (int) (dm.widthPixels / dm.density)));
        banner.setAdListener(new AdListener() {
            @Override public void onAdLoaded() { bannerLoaded = true; bannerRetry = 0; status = "Banner ad showing"; updateSlot(); }
            @Override public void onAdFailedToLoad(LoadAdError e) {
                bannerLoaded = false; updateSlot();
                status = "No ad yet (AdMob code " + e.getCode() + (e.getCode() == 3 ? ": no ad available" : "") + ")";
                // ask again later: 30 s, 1, 2, 4 ... up to 10 minutes
                long wait = Math.min(600_000L, 30_000L << Math.min(bannerRetry++, 5));
                slot.postDelayed(() -> { if (!act.isFinishing() && banner != null) banner.loadAd(new AdRequest.Builder().build()); }, wait);
            }
        });
        slot.addView(banner, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.WRAP_CONTENT, FrameLayout.LayoutParams.WRAP_CONTENT, Gravity.CENTER_HORIZONTAL));
        banner.loadAd(new AdRequest.Builder().build());
    }

    private int bannerRetry = 0;
    private volatile String status = "Starting ads…";
    /** A one-line state for the Settings screen, to see what AdMob answers. */
    String status() { return started.get() ? status : "Waiting for ad consent"; }

    private void updateSlot() {
        slot.setVisibility(wantBanner && bannerLoaded ? View.VISIBLE : View.GONE);
    }

    /** Called by the page: true on the home, language, guidebook and event screens; false in lessons and stories. */
    void setBannerVisible(boolean show) {
        act.runOnUiThread(() -> { wantBanner = show; updateSlot(); });
    }

    private void loadFullScreen() {
        if (act.isFinishing()) return;
        InterstitialAd.load(act, BuildConfig.ADMOB_INTERSTITIAL_ID, new AdRequest.Builder().build(), new InterstitialAdLoadCallback() {
            @Override public void onAdLoaded(InterstitialAd ad) { fullScreen = ad; }
            @Override public void onAdFailedToLoad(LoadAdError e) { fullScreen = null; }
        });
    }

    /** Called by the page after the lesson-complete screens, at a natural break before returning home. */
    void lessonDone() {
        act.runOnUiThread(() -> {
            long now = System.currentTimeMillis();
            if (fullScreen == null || now - lastFullScreen < FULL_SCREEN_GAP_MS || act.isFinishing()) return;
            InterstitialAd ad = fullScreen;
            fullScreen = null;
            lastFullScreen = now;
            ad.setFullScreenContentCallback(new FullScreenContentCallback() {
                @Override public void onAdDismissedFullScreenContent() { loadFullScreen(); }
                @Override public void onAdFailedToShowFullScreenContent(AdError e) { loadFullScreen(); }
            });
            ad.show(act);
        });
    }

    /** Whether the user must be offered a way to change their ad consent (shown in Progress). */
    boolean privacyRequired() {
        return consent != null && consent.getPrivacyOptionsRequirementStatus() == ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED;
    }

    void showPrivacy() {
        act.runOnUiThread(() -> UserMessagingPlatform.showPrivacyOptionsForm(act, formError -> {
            if (consent.canRequestAds()) init();
        }));
    }

    void pause() { if (banner != null) banner.pause(); }
    void resume() { if (banner != null) banner.resume(); }
    void destroy() { if (banner != null) banner.destroy(); }
}
