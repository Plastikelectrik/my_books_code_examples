import random
random.seed(7)
t=9*3600
out=[]
for i in range(6000):
    t+=random.choice([0,0,1])
    m=(t//60)%60; s=t%60; h=t//3600
    bad=33360<=t<33900
    r=random.random()
    if bad and r<.12: l=("ERROR","checkout",f"payment {8000+i} timed out")
    elif bad and r<.16: l=("ERROR","web",f"no answer from checkout after {random.randint(900,3000)}ms")
    elif r<.004: l=("ERROR","mail",f"cannot deliver to user {random.randint(1,900)}")
    elif r<.05: l=("WARN","web",f"slow answer {random.randint(400,900)}ms")
    else: l=("INFO","web",f"GET /item/{random.randint(1,500)} 200 in {random.randint(3,40)}ms")
    out.append(f"2026-12-24T{h:02}:{m:02}:{s:02}Z {l[0]:<5} {l[1]:<8} {l[2]}")
    if bad and l[1]=="checkout" and r<.01: out.append("  at pay (checkout.js:44)")
open("vein/samples.log","w").write("\n".join(out)+"\n")
