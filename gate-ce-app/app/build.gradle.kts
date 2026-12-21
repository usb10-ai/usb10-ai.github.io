plugins {
    id("com.android.application")
}
// Version comes from gate-ce/version.js (shared with the web app's update check)
val gateVersion = rootProject.file("../gate-ce/version.js").readText()
val gateCode = Regex("code:\\s*(\\d+)").find(gateVersion)!!.groupValues[1].toInt()
val gateName = Regex("name:\\s*\"([^\"]+)\"").find(gateVersion)!!.groupValues[1]
// Google Play needs a higher version code for every upload, even when version.js is unchanged:
// code 14 + Play build #7 -> 14007.
val runNumber = (System.getenv("GITHUB_RUN_NUMBER") ?: "0").toInt() % 1000
// Google Play upload key (same key as Bhasha): supplied by the Play build workflow from GitHub secrets.
val uploadKeystore = System.getenv("GATE_UPLOAD_KEYSTORE_FILE")
// AdMob IDs for the Play version. Until real ones are set here (or as GATE_ADMOB_* repository variables),
// Google's official test IDs are used, which only ever show "Test Ad" placeholders.
fun admob(name: String, default: String) = System.getenv(name)?.takeIf { it.isNotBlank() } ?: default
val admobAppId = admob("GATE_ADMOB_APP_ID", "ca-app-pub-3940256099942544~3347511713")
val admobBanner = admob("GATE_ADMOB_BANNER_ID", "ca-app-pub-3940256099942544/9214589741")
val admobInterstitial = admob("GATE_ADMOB_INTERSTITIAL_ID", "ca-app-pub-3940256099942544/1033173712")
android {
    namespace = "in.gatece.mocktest"
    compileSdk = 36
    defaultConfig {
        applicationId = "in.gatece.mocktest"
        minSdk = 24
        targetSdk = 36          // Google Play requires Android 16 (API 36) for new apps and updates
        versionCode = gateCode
        versionName = gateName
    }
    buildFeatures { buildConfig = true }
    flavorDimensions += "store"
    productFlavors {
        // The APK on the website: same package as before, so it installs over existing copies.
        create("sideload") {
            dimension = "store"
            buildConfigField("String", "STORE", "\"sideload\"")
        }
        // The Google Play version: its own package name, updated only by Google Play, with ads.
        create("play") {
            dimension = "store"
            applicationId = "io.github.usb10ai.gatece"
            versionCode = gateCode * 1000 + runNumber
            buildConfigField("String", "STORE", "\"play\"")
            manifestPlaceholders["admobAppId"] = admobAppId
            buildConfigField("String", "ADMOB_BANNER_ID", "\"$admobBanner\"")
            buildConfigField("String", "ADMOB_INTERSTITIAL_ID", "\"$admobInterstitial\"")
        }
    }
    signingConfigs {
        // Fixed debug key committed to the repo so every website build is signed identically
        // and new APKs install over old ones. Public key: fine for sideloading, never for Play Store.
        getByName("debug") {
            storeFile = file("debug.keystore")
            storePassword = "android"
            keyAlias = "androiddebugkey"
            keyPassword = "android"
        }
        if (uploadKeystore != null) {
            create("upload") {
                storeFile = file(uploadKeystore)
                storePassword = System.getenv("GATE_UPLOAD_STORE_PASSWORD")
                keyAlias = System.getenv("GATE_UPLOAD_KEY_ALIAS")
                keyPassword = System.getenv("GATE_UPLOAD_KEY_PASSWORD")
            }
        }
    }
    buildTypes {
        getByName("release") {
            isMinifyEnabled = false
            if (uploadKeystore != null) signingConfig = signingConfigs.getByName("upload")
        }
    }
    lint { checkReleaseBuilds = false; abortOnError = false }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
}
dependencies {
    // Ads and the consent (GDPR) form: Google Play version only.
    "playImplementation"("com.google.android.gms:play-services-ads:24.4.0")
    "playImplementation"("com.google.android.ump:user-messaging-platform:3.2.0")
}
