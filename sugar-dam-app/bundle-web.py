"""Copy the web game into the Android app's assets, made fully offline:
the web font is built in, and the win/lose card gets a privacy policy link."""
import base64, pathlib, re, sys
here = pathlib.Path(__file__).parent
page = (here.parent / "sugar-dam/index.html").read_text()
font = base64.b64encode((here / "web/lilita-one.woff2").read_bytes()).decode()

def swap(pattern, new):
    global page
    page, n = re.subn(pattern, lambda m: new, page)
    assert n == 1, f"{pattern!r} found {n} times in sugar-dam/index.html"

swap(r'<link rel="stylesheet" href="https://fonts\.googleapis[^>]*>',
     f'<style>@font-face{{font-family:"Lilita One";src:url(data:font/woff2;base64,{font}) format("woff2")}}</style>')
swap(r'<button id="go"></button>', '<button id="go"></button><a href="https://usb10-ai.github.io/sugar-dam/privacy.html" '
     'style="display:inline-block;padding:12px 12px 0;color:#8a5a3a;font-size:14px">Privacy policy</a>')
rest = page.replace("https://usb10-ai.github.io/sugar-dam/privacy.html", "")
assert "https://" not in rest and "http://" not in rest, "the game must not load anything from the internet"
if "--check" in sys.argv:  # test build only: report the frame rate and whether the board is drawn to the Android log
    page = page.replace("</body>", """<script>{let n=0,t0=performance.now();const c=document.getElementById('c');
requestAnimationFrame(function f(){n++;requestAnimationFrame(f)});
setInterval(()=>{const t=performance.now();console.info(`CHECK fps ${(n*1000/(t-t0)).toFixed(1)} canvas ${c.width}x${c.height} ratio ${devicePixelRatio} visible ${document.visibilityState}`);n=0;t0=t},4000);
addEventListener('error',e=>console.error('CHECK error '+e.message))}</script></body>""")
out = here / "app/src/main/assets/www"
out.mkdir(parents=True, exist_ok=True)
(out / "index.html").write_text(page)
print("bundled", len(page), "characters")
