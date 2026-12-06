import csv
import io
from collections import Counter

DATA = """session,level,event,x,y,cause,time
a,level2.txt,death,1100,470,spikes,14.2
a,level2.txt,death,1180,470,spikes,21.9
a,level2.txt,death,540,520,pit,4.0
b,level2.txt,death,1130,470,spikes,18.4
b,level2.txt,death,1215,470,spikes,25.0
b,level2.txt,death,1250,470,spikes,31.7
c,level2.txt,death,730,470,spikes,9.8
c,level2.txt,death,1160,470,spikes,17.3
c,level2.txt,complete,1870,460,,48.5
"""

rows = list(csv.DictReader(io.StringIO(DATA)))
deaths = [r for r in rows if r["event"] == "death"]
print("Deaths by cause:", Counter(r["cause"] for r in deaths))

sections = Counter(int(r["x"]) // 320 for r in deaths)
for section in range(6):
    count = sections.get(section, 0)
    start = section * 10
    print(f"cols {start:2}-{start + 9:2} {'#' * count:<6} {count}")
