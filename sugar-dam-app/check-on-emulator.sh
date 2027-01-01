#!/usr/bin/env bash
# CI check: start the test app on an emulator, and fail if it crashes, logs an error or shows no game.
# Usage: check-on-emulator.sh <android api> <emulator gpu mode> [cpu-canvas]
set -eo pipefail
echo 'KERNEL=="kvm", GROUP="kvm", MODE="0666", OPTIONS+="static_node=kvm"' | sudo tee /etc/udev/rules.d/99-kvm.rules
sudo udevadm control --reload-rules && sudo udevadm trigger --name-match=kvm
gradle --stop > /dev/null   # free its memory for the emulator
trap 'c=$?; if [ $c != 0 ]; then echo "--- emulator log"; tail -40 emulator.log; echo "--- kernel"; sudo dmesg | tail -15; free -m; grep -E "AndroidRuntime|SugarDam|chromium|lowmemorykiller" logcat.txt | tail -40; fi' EXIT
touch emulator.log logcat.txt
SDK="$ANDROID_HOME/cmdline-tools/latest/bin"; export PATH="$SDK:$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools:$PATH"
export ANDROID_AVD_HOME="$HOME/.android/avd"; mkdir -p "$ANDROID_AVD_HOME"   # avdmanager and the emulator disagree on the default
IMG="system-images;android-$1;google_apis;x86_64"
(yes || true) | sdkmanager --install "$IMG" emulator platform-tools > /dev/null
echo no | avdmanager create avd -n t -k "$IMG" -d pixel_6
(emulator -avd t -no-window -no-audio -no-boot-anim -no-snapshot -gpu $2 -memory 4096 -cores 4 > emulator.log 2>&1 &)
if ! timeout 400 adb wait-for-device shell 'while [ "$(getprop sys.boot_completed)" != 1 ]; do sleep 2; done'; then
  echo "::error::emulator did not start: $(grep -iE 'error|fatal|panic|unknown' emulator.log | head -5 | tr '\n' ' ') $(tail -3 emulator.log | tr '\n' ' ')"; exit 1
fi
P=io.github.usb10ai.sugardam.test
adb install SugarDam-test.apk
adb logcat -c
if [ "$3" = cpu-canvas ]; then   # draw the page without the emulator's fake graphics chip
  adb root; adb wait-for-device
  adb shell "echo '_ --disable-accelerated-2d-canvas --disable-gpu-rasterization' > /data/local/tmp/webview-command-line; chmod 644 /data/local/tmp/webview-command-line"
fi
adb shell am start -W -n $P/io.github.usb10ai.sugardam.MainActivity
(adb logcat -v time > logcat.txt 2>/dev/null &)
sleep 45
adb exec-out screencap -p > screen.png
adb shell input keyevent HOME; sleep 2
adb shell am start -W -n $P/io.github.usb10ai.sugardam.MainActivity; sleep 5
grep -o 'CHECK.*' logcat.txt || true
adb shell pidof $P || { echo "::error::the app is not running"; exit 1; }
if grep -E "FATAL EXCEPTION.*|E SugarDam" logcat.txt; then echo "::error::the app reported an error"; exit 1; fi
pip install -q pillow
python3 - <<'PY'
# The game is colourful; a blank or failed page is not.
from PIL import Image
im = Image.open("screen.png").convert("RGB"); w, h = im.size
px = [im.getpixel((x, y)) for x in range(0, w, 9) for y in range(0, h, 9)]
share = lambda f: sum(map(f, px)) / len(px)
orange = share(lambda p: p[0] > 200 and 70 < p[1] < 200 and p[2] < 80)
colours = len({(r // 24, g // 24, b // 24) for r, g, b in px})
import base64, io
small = io.BytesIO(); im.resize((w // 3, h // 3)).save(small, "JPEG", quality=60)
print("SCREEN " + base64.b64encode(small.getvalue()).decode())
print(f"::notice::Emulator screen {w}x{h}: {colours} colours, {orange:.1%} caramel")
assert colours > 150 and orange > .02, "the game is not visible"
PY
