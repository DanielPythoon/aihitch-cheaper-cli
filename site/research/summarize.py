import json,sys,statistics as st
from collections import defaultdict
rows=defaultdict(list)
for line in open(sys.argv[1]):
    line=line.strip()
    if not line: continue
    r=json.loads(line); rows[r["label"]].append(r)
hdr=f'{"variant":<34}{"n":>3}{"cost med":>10}{"min":>9}{"max":>9}{"ctx_tok":>9}{"out":>7}{"cache_w":>9}{"cache_r":>9}{"turns":>7}'
print(hdr); print("-"*len(hdr))
for k,v in rows.items():
    c=[x["cost"] for x in v]
    f=lambda key: int(st.median([x[key] or 0 for x in v]))
    print(f'{k:<34}{len(v):>3}{st.median(c):>10.4f}{min(c):>9.4f}{max(c):>9.4f}{int(st.median([(x["in"] or 0)+(x["cw"] or 0)+(x["cr"] or 0) for x in v])):>9}{f("out"):>7}{f("cw"):>9}{f("cr"):>9}{st.median([x["turns"] for x in v]):>7.1f}')
