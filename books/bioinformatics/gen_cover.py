import math, random
random.seed(7)
W,H=1054,1492
BG='#123b35'; BG2='#0d2e29'; CREAM='#f4efe4'
COL={'A':'#ef7a5c','T':'#f2c14e','C':'#7fd1bf','G':'#9db8ff'}
PAIR={'A':'T','T':'A','C':'G','G':'C'}
s=[]
cy=820; A=165; k=2*math.pi/360
x0,x1=40,600
# rungs
seq=[random.choice('ACGT') for _ in range(400)]
xs=list(range(x0,x1,21))
for i,x in enumerate(xs):
    b=seq[i]; p=PAIR[b]
    ya=cy+A*math.sin(k*x); yb=cy-A*math.sin(k*x)
    ym=(ya+yb)/2
    depth=math.cos(k*x)  # >0 front
    op=0.55+0.45*abs(depth)
    s.append(f'<line x1="{x}" y1="{ya:.1f}" x2="{x}" y2="{ym:.1f}" stroke="{COL[b]}" stroke-width="13" stroke-linecap="round" opacity="{op:.2f}"/>')
    s.append(f'<line x1="{x}" y1="{ym:.1f}" x2="{x}" y2="{yb:.1f}" stroke="{COL[p]}" stroke-width="13" stroke-linecap="round" opacity="{op:.2f}"/>')
# strands
def strand(sign,front):
    pts=[]
    segs=[];cur=[]
    for x in range(x0-20,x1+30,3):
        y=cy+sign*A*math.sin(k*x)
        f=(sign*math.cos(k*x))>0
        if f==front: cur.append((x,y))
        elif cur: segs.append(cur);cur=[]
    if cur: segs.append(cur)
    for sg in segs:
        if len(sg)<2: continue
        d='M'+' L'.join(f'{a},{b:.1f}' for a,b in sg)
        s.append(f'<path d="{d}" fill="none" stroke="{CREAM if front else "#6f8f88"}" stroke-width="{17 if front else 13}" stroke-linecap="round"/>')
strand(1,False);strand(-1,False);strand(1,True);strand(-1,True)
# data matrix: columns dissolving from helix line
gx0,gx1=560,1000; cell=30; gap=7; rows=10
gy0=cy-(rows*(cell+gap)-gap)/2
ncol=int((gx1-gx0)/(cell+gap))
for j in range(ncol):
    t=j/(ncol-1)
    for r in range(rows):
        b=random.choice('ACGT')
        tx=gx0+j*(cell+gap); ty=gy0+r*(cell+gap)
        # start position: collapsed on helix centre line
        sy=cy-cell/2+random.uniform(-30,30)
        e=min(1,t*1.6)
        y=sy+(ty-sy)*e
        x=tx+random.uniform(-8,8)*(1-e)
        if random.random()>0.35+0.75*t: continue
        sz=cell*(0.55+0.45*e)
        op=0.35+0.65*e
        s.append(f'<rect x="{x+(cell-sz)/2:.1f}" y="{y+(cell-sz)/2:.1f}" width="{sz:.1f}" height="{sz:.1f}" rx="4" fill="{COL[b]}" opacity="{op*random.uniform(.55,1):.2f}"/>')
svg='\n'.join(s)
letters=''.join(f'<span style="color:{COL[b]}">{b}</span>' for b in 'ATGCGTACCGGATTACGCTAGCATGGCA')
html=f'''<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="pretendard.css"><style>
html,body{{margin:0}}body{{width:{W}px;height:{H}px;overflow:hidden}}
.c{{position:relative;width:{W}px;height:{H}px;background:radial-gradient(120% 80% at 30% 20%,{BG} 0%,{BG2} 100%);font-family:Pretendard,sans-serif;color:{CREAM}}}
.eb{{position:absolute;left:84px;top:150px;font-size:23px;font-weight:700;letter-spacing:.34em;color:{COL['C']}}}
h1{{position:absolute;left:78px;top:186px;margin:0;font-size:156px;font-weight:800;letter-spacing:-.045em;line-height:1}}
.sub{{position:absolute;left:84px;top:380px;font-size:40px;font-weight:500;color:#cfd9d4}}
.seq{{position:absolute;left:84px;top:1150px;font-family:Menlo,monospace;font-size:31px;font-weight:700;letter-spacing:.28em}}
.ft{{position:absolute;left:84px;right:84px;bottom:92px;display:flex;justify-content:space-between;align-items:baseline}}
.ft b{{font-size:30px;font-weight:800;letter-spacing:-.01em}}.ft span{{font-size:20px;font-weight:700;letter-spacing:.26em;color:#9fb8b1}}
svg{{position:absolute;inset:0}}
</style></head><body><div class="c">
<svg width="{W}" height="{H}">{svg}</svg>
<div class="eb">BIOINFORMATICS</div>
<h1>생물정보학</h1>
<div class="sub">생명을 데이터로 읽는 법</div>
<div class="seq">{letters}</div>
<div class="ft"><b>froggydisk</b><span>DNA · SEQUENCE · OMICS</span></div>
<svg width="{W}" height="{H}" style="pointer-events:none;mix-blend-mode:overlay;opacity:.35"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="3"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>
</div></body></html>'''
open('cover-bio.html','w').write(html)
