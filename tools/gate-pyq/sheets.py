"""Stack per-question comparison shots into review sheets: python3 sheets.py <prefix> <q1,q2,...> <out.png>"""
import sys
from PIL import Image
SP = "/tmp/claude-0/s/923138963844/scratchpad/shots/"
prefix, qs, out = sys.argv[1], sys.argv[2].split(","), sys.argv[3]
ims = [Image.open(f"{SP}{prefix}_{q}.png") for q in qs]
W = max(i.width for i in ims); H = sum(i.height for i in ims)
sheet = Image.new("RGB", (W, H), "white"); y = 0
for i in ims: sheet.paste(i, (0, y)); y += i.height
sheet.save(out)
print(out, sheet.size)
