plugins {
    id("com.android.application")
}
// Every CI build gets a higher version code, so a new build always installs over the old one.
val buildNumber = (System.getenv("GITHUB_RUN_NUMBER") ?: "1").toInt()
// Google Play upload key: supplied by the Play build workflow from GitHub secrets, never committed.
val uploadKeystore = System.getenv("BHASHA_UPLOAD_KEYSTORE_FILE")
// AdMob IDs for the Play version (Bhasha in AdMob account pub-9373891093670764). They are not secret:
// they ship inside every copy of the app. Repository variables BHASHA_ADMOB_* can override them, e.g. with
// Google's test IDs (app ca-app-pub-3940256099942544~3347511713, banner .../9214589741, interstitial .../1033173712).
fun admob(name: String, default: String) = System.getenv(name)?.takeIf { it.isNotBlank() } ?: default
val admobAppId = admob("BHASHA_ADMOB_APP_ID", "ca-app-pub-9373891093670764~7945457984")
val admobBanner = admob("BHASHA_ADMOB_BANNER_ID", "ca-app-pub-9373891093670764/3814641284")
val admobInterstitial = admob("BHASHA_ADMOB_INTERSTITIAL_ID", "ca-app-pub-9373891093670764/5628773062")
android {
    namespace = "in.bhasha.learn"
    compileSdk = 36
    defaultConfig {
        applicationId = "in.bhasha.learn"
        minSdk = 24
        targetSdk = 36          // Google Play requires Android 16 (API 36) for new apps and updates
        versionCode = buildNumber
        versionName = "1.0.$buildNumber"
    }
    buildFeatures { buildConfig = true }
    flavorDimensions += "store"
    productFlavors {
        // The APK on the website: same package as before, so it updates existing installs and can update itself.
        create("sideload") {
            dimension = "store"
            buildConfigField("String", "STORE", "\"sideload\"")
        }
        // The Google Play version: its own package name, updated only by Google Play.
        create("play") {
            dimension = "store"
            applicationId = "io.github.usb10ai.bhasha"
            buildConfigField("String", "STORE", "\"play\"")
            manifestPlaceholders["admobAppId"] = admobAppId
            buildConfigField("String", "ADMOB_BANNER_ID", "\"$admobBanner\"")
            buildConfigField("String", "ADMOB_INTERSTITIAL_ID", "\"$admobInterstitial\"")
        }
    }
    signingConfigs {
        // Fixed debug key committed to the repo so every website build is signed identically
        // and new APKs install over old ones (keeping progress). Fine for sideloading, never for Play Store.
        getByName("debug") {
            storeFile = file("debug.keystore")
            storePassword = "android"
            keyAlias = "androiddebugkey"
            keyPassword = "android"
        }
        if (uploadKeystore != null) {
            create("upload") {
                storeFile = file(uploadKeystore)
                storePassword = System.getenv("BHASHA_UPLOAD_STORE_PASSWORD")
                keyAlias = System.getenv("BHASHA_UPLOAD_KEY_ALIAS")
                keyPassword = System.getenv("BHASHA_UPLOAD_KEY_PASSWORD")
            }
        }
    }
    buildTypes {
        getByName("release") {
            // R8 shrinks and obfuscates the code (Google Play asks for this); the mapping file
            // goes inside the .aab, so Play can still show readable crash reports.
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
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
    // Newer versions of two libraries the ads SDK pulls in (Play flags the old ones as outdated)
    "playImplementation"("androidx.fragment:fragment:1.8.5")
    "playImplementation"("androidx.activity:activity:1.9.3")
}
