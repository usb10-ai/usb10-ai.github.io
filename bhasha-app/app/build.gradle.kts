plugins {
    id("com.android.application")
}
// Every CI build gets a higher version code, so a new build always installs over the old one.
val buildNumber = (System.getenv("GITHUB_RUN_NUMBER") ?: "1").toInt()
// Google Play upload key: supplied by the Play build workflow from GitHub secrets, never committed.
val uploadKeystore = System.getenv("BHASHA_UPLOAD_KEYSTORE_FILE")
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
            isMinifyEnabled = false
            if (uploadKeystore != null) signingConfig = signingConfigs.getByName("upload")
        }
    }
    lint { checkReleaseBuilds = false; abortOnError = false }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
}
