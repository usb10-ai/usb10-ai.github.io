plugins {
    id("com.android.application")
}
// Every CI build gets a higher version code, as Google Play requires for each upload.
val buildNumber = (System.getenv("GITHUB_RUN_NUMBER") ?: "1").toInt()
// Google Play upload key: supplied by the build workflow from GitHub secrets, never committed.
val uploadKeystore = System.getenv("UPLOAD_KEYSTORE_FILE")
android {
    namespace = "io.github.usb10ai.sugardam"
    compileSdk = 36
    defaultConfig {
        applicationId = "io.github.usb10ai.sugardam"
        minSdk = 26
        targetSdk = 36          // Google Play requires Android 16 (API 36) for new apps
        versionCode = buildNumber
        versionName = "1.0.$buildNumber"
    }
    signingConfigs {
        // Test builds only. Google Play gets the bundle signed with the upload key.
        getByName("debug") {
            storeFile = file("debug.keystore")
            storePassword = "android"
            keyAlias = "androiddebugkey"
            keyPassword = "android"
        }
        if (uploadKeystore != null) {
            create("upload") {
                storeFile = file(uploadKeystore)
                storePassword = System.getenv("UPLOAD_STORE_PASSWORD")
                keyAlias = System.getenv("UPLOAD_KEY_ALIAS")
                keyPassword = System.getenv("UPLOAD_KEY_PASSWORD")
            }
        }
    }
    buildTypes {
        // The test app installs beside the Play version instead of clashing with it
        getByName("debug") { applicationIdSuffix = ".test" }
        getByName("release") {
            isMinifyEnabled = false
            if (uploadKeystore != null) signingConfig = signingConfigs.getByName("upload")
        }
    }
    lint { checkReleaseBuilds = false; abortOnError = false }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
}
