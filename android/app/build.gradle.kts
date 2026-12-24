import java.util.Properties

plugins {
    id("com.android.application")
}

// Release signing is read from android/keystore.properties, which is never committed. Without it, only debug builds are signed.
val signing = Properties().apply {
    rootProject.file("keystore.properties").takeIf { it.exists() }?.inputStream()?.use(::load)
}

android {
    namespace = "com.bugwhisperer.nepalpatro"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.bugwhisperer.nepalpatro"
        minSdk = 26
        targetSdk = 36
        versionCode = 3
        versionName = "1.0.2"
    }

    signingConfigs {
        if (signing.containsKey("storeFile")) {
            create("release") {
                storeFile = file(signing.getProperty("storeFile"))
                storePassword = signing.getProperty("storePassword")
                keyAlias = signing.getProperty("keyAlias")
                keyPassword = signing.getProperty("keyPassword")
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
            signingConfig = signingConfigs.findByName("release")
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    // The website's pictures are already compressed.
    androidResources { noCompress += "webp" }

    testOptions { unitTests.isIncludeAndroidResources = true }
}

// The website is copied in as it is, so the app and the site always share one source.
abstract class CopySite : DefaultTask() {
    @get:InputFiles @get:PathSensitive(PathSensitivity.RELATIVE) abstract val site: ConfigurableFileCollection
    @get:Internal abstract val root: DirectoryProperty
    @get:OutputDirectory abstract val output: DirectoryProperty
    @get:Inject abstract val files: FileSystemOperations

    @TaskAction fun copy() {
        files.sync {
            from(root) {
                include(PATTERNS)
            }
            into(output.dir("web"))
        }
    }

    companion object {
        val PATTERNS = listOf(
            "index.html", "styles.css", "app.js", "calculators.js", "manifest.webmanifest", "favicon.ico",
            "build/icon.png", "art/**", "fonts/**", "data/*.js", "data/*.json", "vendor/**"
        )
    }
}

val copySite = tasks.register<CopySite>("copySite") {
    val repository = rootProject.layout.projectDirectory.dir("..")
    root.set(repository)
    site.from(repository.asFileTree.matching { include(CopySite.PATTERNS) })
}

androidComponents {
    onVariants { it.sources.assets?.addGeneratedSourceDirectory(copySite, CopySite::output) }
}

dependencies {
    testImplementation("junit:junit:4.13.2")
    testImplementation("org.robolectric:robolectric:4.18.1")
}
