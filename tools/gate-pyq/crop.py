"""Hand crops: python3 crop.py <pdf-dir> <out-dir>. Reads CROPS from fix/<paper>.py ({name: (pdf, page, x0, y0, x1, y1)})."""
import sys, os, runpy, pymupdf
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__))
src, out = sys.argv[1], sys.argv[2]
for f in sorted(os.listdir(os.path.join(here, "fix"))):
    if not f.endswith(".py"): continue
    C = runpy.run_path(os.path.join(here, "fix", f)).get("CROPS", {})
    for name, (pdf, pno, *box) in C.items():
        doc = pymupdf.open(os.path.join(src, pdf)); page = doc[pno]
        pix = page.get_pixmap(matrix=pymupdf.Matrix(3, 3), clip=pymupdf.Rect(*box), colorspace=pymupdf.csGRAY)
        im = Image.frombytes("L", (pix.width, pix.height), pix.samples).point(lambda v: 255 if v >= 215 else v).quantize(16)
        os.makedirs(os.path.join(out, f[:-3]), exist_ok=True)
        im.save(os.path.join(out, f[:-3], name), optimize=True); print(f[:-3], name, im.size)
