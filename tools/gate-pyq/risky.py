import json, re, sys
paper = sys.argv[1]
d = json.load(open('out/%s.json' % paper))
out = []
for k, v in d.items():
    t = v['q'] + ' '.join(v['opts'] or [])
    plain = re.sub(r'</?(p|i|b)>|<p class="c">', '', t)
    if v['flags'] or v['figs'] or '<' in plain or '\\(' in t or re.search(r'\b(m|cm|mm|km|N|kN)[234]\b|[0-9][a-zA-Z]{1,2}[0-9]', plain) or re.search(r'[^\x00-\u024f\u2013-\u2122°×−≤≥μθαβγσττφρπΔελωσ′″→←≈±√∞≠∑∫∂·…•▪]', plain):
        out.append(k)
print(len(out), ','.join(out))
