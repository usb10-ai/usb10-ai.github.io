"""Convert fix/<paper>.py (dict F of hand-typed corrections) to JSON for compare.js / build.py."""
import sys, json, os, runpy
here = os.path.dirname(os.path.abspath(__file__))
out = sys.argv[1]
for f in sorted(os.listdir(os.path.join(here, "fix"))):
    if not f.endswith(".py"): continue
    F = runpy.run_path(os.path.join(here, "fix", f))["F"]
    json.dump({str(k): v for k, v in F.items()}, open(os.path.join(out, f[:-3] + ".json"), "w"), ensure_ascii=False, indent=1)
    print(f, len(F))
