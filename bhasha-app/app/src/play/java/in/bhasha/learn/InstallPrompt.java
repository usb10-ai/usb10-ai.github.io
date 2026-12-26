package in.bhasha.learn;

import android.app.Activity;
import android.content.Intent;

/** Google Play version: Google Play installs updates, so the app never opens the installer itself. */
final class InstallPrompt {
    private InstallPrompt() { }

    static boolean show(Activity a, Intent status) { return false; }
}
