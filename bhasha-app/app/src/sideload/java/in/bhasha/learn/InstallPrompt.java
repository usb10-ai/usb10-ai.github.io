package in.bhasha.learn;

import android.app.Activity;
import android.content.ComponentName;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageInstaller;
import android.os.Build;

/**
 * Website version: opens Android's "Do you want to update this app?" screen when our own
 * PackageInstaller session asks for it. The screen to open arrives inside a broadcast, so before
 * starting it we check that it belongs to a system app (the package installer) and strip any
 * URI permission grants, as Google's guidance on intent redirection asks.
 */
final class InstallPrompt {
    private InstallPrompt() { }

    /** Returns false when there was nothing safe to open. */
    static boolean show(Activity a, Intent status) {
        Intent confirm = Build.VERSION.SDK_INT >= 33
                ? status.getParcelableExtra(Intent.EXTRA_INTENT, Intent.class)
                : status.getParcelableExtra(Intent.EXTRA_INTENT);
        if (confirm == null || status.getIntExtra(PackageInstaller.EXTRA_STATUS, -1) != PackageInstaller.STATUS_PENDING_USER_ACTION) return false;
        ComponentName target = confirm.resolveActivity(a.getPackageManager());
        if (target == null) return false;
        try {
            ApplicationInfo info = a.getPackageManager().getApplicationInfo(target.getPackageName(), 0);
            if ((info.flags & ApplicationInfo.FLAG_SYSTEM) == 0) return false;
        } catch (Exception e) {
            return false;
        }
        confirm.setComponent(target);
        confirm.removeFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION
                | Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION | Intent.FLAG_GRANT_PREFIX_URI_PERMISSION);
        a.startActivity(confirm.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
        return true;
    }
}
