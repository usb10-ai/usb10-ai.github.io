/* Single source of the GATE CE app version.
 * Read by the web page (update check), by the Android build (versionCode/versionName)
 * and fetched online by older copies to detect that an update is available.
 * Bump "code" by 1 and change "name" whenever the site or app changes. */
window.GATE_VERSION = { code: 15, name: "3.0", notes: "Works on Android 16, with edge-to-edge screens and the new back gesture" };
