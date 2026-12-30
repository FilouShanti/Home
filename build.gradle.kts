plugins {
    id("com.android.application") version "8.10.1"
}

val serial = (System.getenv("GITHUB_RUN_NUMBER") ?: "0").toInt()
require(serial in 0..2000000000)
val signingPath = System.getenv("HOME_SIGNING_PATH")
val prepared = file("build/home/AndroidManifest.xml")
prepared.parentFile.mkdirs()
val cleanManifest = file("AndroidManifest.xml").readText()
    .replace(" package=\"app.home.pocket.six\"", "")
    .replace(Regex(" android:version(Code|Name)=\"[^\"]*\""), "")
    .replace(Regex("""<uses-sdk[^>]*/>"""), "")
require(!cleanManifest.contains(" package="))
prepared.writeText(cleanManifest)

android {
    namespace = "app.home.pocket.six"
    compileSdk = 35
    defaultConfig {
        applicationId = "app.home.pocket.six"
        minSdk = 29
        targetSdk = 35
        versionCode = 60200 + serial
        versionName = if (serial == 0) "6.2.0" else "6.2.$serial"
    }
    sourceSets {
        getByName("main") {
            manifest.srcFile(prepared)
            java.setSrcDirs(listOf("src"))
            assets.setSrcDirs(listOf("assets"))
            res.setSrcDirs(listOf("res"))
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    signingConfigs {
        if (signingPath != null) {
            create("home") {
                storeFile = file(signingPath)
                storeType = "PKCS12"
                storePassword = System.getenv("HOME_SIGNING_PASSWORD")
                keyAlias = "home-test"
                keyPassword = System.getenv("HOME_SIGNING_PASSWORD")
            }
        }
    }
    buildTypes {
        getByName("release") {
            isMinifyEnabled = false
            if (signingPath != null) signingConfig = signingConfigs.getByName("home")
        }
    }
}
