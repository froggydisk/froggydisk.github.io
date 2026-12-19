import math
W,H=1054,1492
BG='#f3eee3'; INK='#16161a'; NAVY='#1e3550'; CLAY='#cc785c'; MUST='#e3ae4a'; TEAL='#5f8f86'; SAND='#e6dccb'
L,T=72,500; GW=W-2*L; GH=H-T-150
cw,ch=GW/3,GH/2
def tile(i,j): return L+i*cw, T+j*ch
s=[]
def rect(x,y,w,h,c): s.append(f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" fill="{c}"/>')
def poly(pts,c): s.append('<path d="M'+' L'.join(f'{a:.1f},{b:.1f}' for a,b in pts)+f' Z" fill="{c}"/>')
# A navy: filled sine
x,y=tile(0,0); rect(x,y,cw,ch,NAVY)
mid=y+ch*0.55; pts=[(x,y+ch)]
for k in range(201):
    t=k/200; pts.append((x+cw*t, mid-ch*0.22*math.sin(2*math.pi*1.5*t)))
pts.append((x+cw,y+ch)); poly(pts,MUST)
# B clay: unit circle with poles
x,y=tile(1,0); rect(x,y,cw,ch,CLAY)
cx,cy,r=x+cw/2,y+ch/2,min(cw,ch)*0.34
s.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{BG}"/>')
for a in (math.pi/3,-math.pi/3):
    s.append(f'<circle cx="{cx+0.62*r*math.cos(a):.1f}" cy="{cy-0.62*r*math.sin(a):.1f}" r="{r*0.14:.1f}" fill="{NAVY}"/>')
# C sand: square pulse
x,y=tile(2,0); rect(x,y,cw,ch,SAND)
rect(x+cw*0.3,y+ch*0.28,cw*0.4,ch*0.5,TEAL); rect(x+cw*0.1,y+ch*0.78,cw*0.8,ch*0.035,INK)
# D teal: spectrum bars
x,y=tile(0,1); rect(x,y,cw,ch,TEAL)
n=6; bw=cw*0.8/n
for k in range(n):
    h=ch*0.62/(2*k+1)**0.75; rect(x+cw*0.1+k*bw+bw*0.15,y+ch*0.82-h,bw*0.7,h,BG)
# E mustard: sinc filled
x,y=tile(1,1); rect(x,y,cw,ch,MUST)
base=y+ch*0.68; pts=[(x,base)]
for k in range(301):
    u=(k/300-0.5)*6.5; v=1 if abs(u)<1e-9 else math.sin(math.pi*u)/(math.pi*u)
    pts.append((x+cw*k/300, base-ch*0.48*v))
pts.append((x+cw,base)); poly(pts,CLAY)
# F navy: two overlapping discs (convolution / product)
x,y=tile(2,1); rect(x,y,cw,ch,INK)
r=min(cw,ch)*0.26
s.append(f'<defs><clipPath id="lc"><circle cx="{x+cw*0.38}" cy="{y+ch/2}" r="{r}"/></clipPath></defs>')
s.append(f'<circle cx="{x+cw*0.38}" cy="{y+ch/2}" r="{r}" fill="{CLAY}"/>')
s.append(f'<circle cx="{x+cw*0.62}" cy="{y+ch/2}" r="{r}" fill="{MUST}"/>')
s.append(f'<circle cx="{x+cw*0.62}" cy="{y+ch/2}" r="{r}" fill="{BG}" clip-path="url(#lc)"/>')
svg='\n'.join(s)
html=f'''<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="pretendard.css"><style>
html,body{{margin:0}}
.c{{position:relative;width:{W}px;height:{H}px;background:{BG};font-family:"Pretendard Variable",Pretendard,sans-serif;color:{INK};overflow:hidden}}
.eb{{position:absolute;left:{L}px;top:132px;font-weight:600;font-size:22px;letter-spacing:.28em;color:{CLAY}}}
h1{{position:absolute;left:{L-6}px;top:168px;margin:0;font-weight:800;font-size:128px;letter-spacing:-.05em;line-height:1.02;white-space:nowrap}}
.sub{{position:absolute;left:{L}px;top:338px;font-weight:500;font-size:40px;letter-spacing:-.02em;color:{NAVY}}}
.ft{{position:absolute;left:{L}px;right:{L}px;bottom:62px;display:flex;justify-content:space-between;align-items:baseline}}
.ft b{{font-weight:700;font-size:28px}} .ft span{{font-weight:600;font-size:18px;letter-spacing:.22em;color:{TEAL}}}
</style></head><body><div class="c">
<div class="eb">SIGNALS AND SYSTEMS</div>
<h1>신호 및 시스템</h1>
<div class="sub">시간 영역에서 z 변환까지</div>
<svg width="{W}" height="{H}" style="position:absolute;left:0;top:0">{svg}</svg>
<div class="ft"><b>froggydisk</b><span>FOURIER · LAPLACE · Z</span></div>
<svg width="{W}" height="{H}" style="position:absolute;inset:0;pointer-events:none;mix-blend-mode:multiply;opacity:.28"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .2 0 0 0 0 .18 0 0 0 0 .14 0 0 0 .6 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>
</div></body></html>'''
open('cover2-1.html','w').write(html)
