# The web app calls these Java methods by name through the JavaScript bridges
# (AndroidTTS, AndroidApp), so R8 must keep them exactly as they are.
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-keepattributes JavascriptInterface
-keep class in.bhasha.learn.MainActivity$* { *; }
