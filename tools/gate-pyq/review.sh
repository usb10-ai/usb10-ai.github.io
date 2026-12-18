# usage: review.sh <paper> <prefix> [per-sheet]
P=$1; X=$2; N=${3:-5}
cd /tmp/claude-0/s/923138963844/scratchpad
(cd /home/user/usb10-ai.github.io/tools/gate-pyq && python3 fixes.py /tmp/claude-0/s/923138963844/scratchpad/fix >/dev/null)
python3 tools/extract.py dl out $P
python3 /home/user/usb10-ai.github.io/tools/gate-pyq/crop.py dl out >/dev/null
node tools/compare.js $P all $X >/dev/null
L=$(python3 tools/risky.py $P | cut -d' ' -f2)
rm -f rv_${X}_*.png
python3 - "$L" $X $N <<'PY'
import sys, subprocess
qs = sys.argv[1].split(','); X = sys.argv[2]; N = int(sys.argv[3])
for i in range(0, len(qs), N):
    g = ','.join(qs[i:i+N])
    subprocess.run(['python3', '/home/user/usb10-ai.github.io/tools/gate-pyq/sheets.py', X, g, 'rv_%s_%02d.png' % (X, i // N)], stdout=subprocess.DEVNULL)
PY
ls rv_${X}_*.png | tr '\n' ' '
