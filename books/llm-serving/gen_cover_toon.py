W, H = 1054, 1492
BG = '#f7b84b'; K = '#1d1b18'; CREAM = '#fff6e6'; COR = '#ef6a45'; TEAL = '#3fa58f'; BLUE = '#4a6cf0'; DESK = '#e8893a'
sw = 'stroke="#1d1b18" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"'
s = []
A = s.append

# background: sunburst behind the chip, halftone corners
import math
cx, cy = 520, 960
for k in range(18):
    a1 = 2*math.pi*k/18; a2 = a1 + math.pi/18
    A(f'<path d="M{cx},{cy} L{cx+900*math.cos(a1):.0f},{cy+900*math.sin(a1):.0f} L{cx+900*math.cos(a2):.0f},{cy+900*math.sin(a2):.0f} Z" fill="#fbcd6c" opacity=".55"/>')
A('<defs><pattern id="ht" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="3.2" fill="#1d1b18"/></pattern>'
  '<radialGradient id="fadeA"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>'
  '<mask id="m1"><circle cx="1054" cy="0" r="330" fill="url(#fadeA)"/></mask><mask id="m2"><circle cx="0" cy="1220" r="300" fill="url(#fadeA)"/></mask>'
  '<filter id="pop" x="-20%" y="-20%" width="140%" height="140%"><feOffset in="SourceAlpha" dx="7" dy="7" result="o"/><feFlood flood-color="#1d1b18"/>'
  '<feComposite operator="in" in2="o" result="sh"/>'
  '<feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>')
A('<rect width="1054" height="1492" fill="url(#ht)" mask="url(#m1)" opacity=".16"/><rect width="1054" height="1492" fill="url(#ht)" mask="url(#m2)" opacity=".16"/>')
A('<g filter="url(#pop)">')
# badge
A(f'<g transform="translate(815,372) rotate(10)"><circle r="104" fill="{TEAL}" {sw}/><circle r="86" fill="none" stroke="{CREAM}" stroke-width="3" stroke-dasharray="6 7"/>'
  f'<text y="-22" text-anchor="middle" font-family="Jua" font-size="25" fill="{CREAM}">H100 · Llama</text>'
  f'<text y="18" text-anchor="middle" font-family="Black Han Sans" font-size="40" fill="#fff">vLLM</text>'
  f'<text y="54" text-anchor="middle" font-family="Jua" font-size="28" fill="{CREAM}">기준 계산</text></g>')
# stopwatch
A(f'<g transform="translate(690,530) rotate(12)"><rect x="-12" y="-70" width="24" height="16" rx="4" fill="{CREAM}" {sw}/>'
  f'<circle r="54" fill="{CREAM}" {sw}/><path d="M0,0 L0,-36" {sw} stroke-width="6"/><path d="M0,0 L24,10" {sw} stroke-width="6"/>'
  f'<text y="40" text-anchor="middle" font-family="Black Han Sans" font-size="17" fill="{COR}">TTFT</text></g>')
A('</g>')
# sparkles / doodles
def spark(x, y, r, c=K):
    A(f'<path d="M{x},{y-r} Q{x},{y} {x+r},{y} Q{x},{y} {x},{y+r} Q{x},{y} {x-r},{y} Q{x},{y} {x},{y-r} Z" fill="{c}"/>')
spark(965, 180, 22, CREAM); spark(700, 170, 16); spark(300, 560, 14, CREAM); spark(985, 760, 18)
A('<g filter="url(#pop)">')

# flying request envelopes (from upper left) with motion lines
for (x, y, r) in [(120, 760, -12), (230, 700, -6), (330, 650, 4)]:
    A(f'<g transform="translate({x},{y}) rotate({r})">'
      f'<rect x="-48" y="-34" width="96" height="70" rx="6" fill="{CREAM}" {sw}/>'
      f'<path d="M-48,-34 L0,0 L48,-34" fill="none" {sw}/>'
      f'<text x="0" y="27" text-anchor="middle" font-family="Jua" font-size="19" fill="{K}">요청</text></g>')
for (x, y) in [(40, 770), (150, 705), (250, 650)]:
    A(f'<line x1="{x-40}" y1="{y+10}" x2="{x-12}" y2="{y+6}" {sw} stroke-width="4"/>'
      f'<line x1="{x-34}" y1="{y+28}" x2="{x-14}" y2="{y+24}" {sw} stroke-width="4"/>')

# speech bubble from the chip
A(f'<path d="M470,610 h330 a26,26 0 0 1 26,26 v84 a26,26 0 0 1 -26,26 h-200 l-50,58 l0,-58 h-80 a26,26 0 0 1 -26,-26 v-84 a26,26 0 0 1 26,-26 Z" fill="{CREAM}" {sw}/>')
A(f'<text x="635" y="670" text-anchor="middle" font-family="Jua" font-size="34" fill="{K}">배치로 한 번에</text>'
  f'<text x="635" y="714" text-anchor="middle" font-family="Jua" font-size="34" fill="{K}">받을게요!</text>')

# chip character body
A(f'<rect x="380" y="850" width="280" height="270" rx="34" fill="{CREAM}" {sw}/>')
for k in range(5):  # pins
    y = 885 + k*44
    A(f'<rect x="352" y="{y}" width="28" height="16" rx="4" fill="#c9c1b2" {sw} stroke-width="4"/>')
    A(f'<rect x="660" y="{y}" width="28" height="16" rx="4" fill="#c9c1b2" {sw} stroke-width="4"/>')
for k in range(4):
    x = 425 + k*60
    A(f'<rect x="{x}" y="822" width="16" height="28" rx="4" fill="#c9c1b2" {sw} stroke-width="4"/>')
A(f'<rect x="430" y="900" width="180" height="150" rx="18" fill="{BLUE}" {sw}/>')
# face on the die
for ex in (488, 552):
    A(f'<circle cx="{ex}" cy="955" r="15" fill="{K}"/><circle cx="{ex+5}" cy="950" r="5" fill="#fff"/>')
A(f'<path d="M496,996 Q520,1020 544,996" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>')
A(f'<ellipse cx="462" cy="990" rx="12" ry="7" fill="{COR}" opacity=".85"/><ellipse cx="578" cy="990" rx="12" ry="7" fill="{COR}" opacity=".85"/>')
A(f'<text x="520" y="1088" text-anchor="middle" font-family="Black Han Sans" font-size="26" fill="{K}">GPU</text>')
# sweat drop
A(f'<path d="M640,880 q14,22 0,30 q-14,-8 0,-30 Z" fill="#8fd3ff" {sw} stroke-width="4"/>')
# raised right arm throwing tokens
A(f'<path d="M688,930 q60,-10 78,-70" fill="none" {sw} stroke-width="7"/>')
A(f'<circle cx="768" cy="852" r="14" fill="{CREAM}" {sw}/>')

# tokens popping out one by one
toks = [('네', 808, 812, -8, COR), (',', 0, 0, 0, CREAM), ('알', 880, 752, -4, TEAL), ('겠', 930, 680, 8, CREAM), ('어요', 940, 594, -6, BLUE)]
for t, x, y, r, c in toks:
    w = 64 if len(t) == 1 else 92
    if t == ',': continue
    A(f'<g transform="translate({x},{y}) rotate({r})"><rect x="{-w/2}" y="-32" width="{w}" height="64" rx="10" fill="{c}" {sw}/>'
      f'<text x="0" y="14" text-anchor="middle" font-family="Jua" font-size="38" fill="{K if c==CREAM else "#fff"}">{t}</text></g>')
A(f'<path d="M790,880 q14,-6 26,-2" fill="none" {sw} stroke-width="4"/>')

# desk with front panel and drawers
A(f'<rect x="96" y="1100" width="862" height="34" rx="10" fill="#f39a4c" {sw}/>')
A(f'<rect x="120" y="1134" width="814" height="62" rx="6" fill="{DESK}" {sw}/>')
for dx in (200, 700):
    A(f'<rect x="{dx}" y="1148" width="154" height="34" rx="6" fill="#f39a4c" {sw} stroke-width="4"/><line x1="{dx+57}" y1="1165" x2="{dx+97}" y2="1165" {sw} stroke-width="5"/>')
# arms resting / left hand on desk
# stacked blocks on the left (KV / 배치 / 양자화)
for k, (lab, c, dx) in enumerate([('양자화', TEAL, 8), ('배치', COR, -10), ('KV 캐시', CREAM, 4)]):
    y = 1054 - k*48
    A(f'<rect x="{150+dx}" y="{y}" width="160" height="46" rx="6" fill="{c}" {sw}/>'
      f'<text x="{230+dx}" y="{y+32}" text-anchor="middle" font-family="Jua" font-size="25" fill="{K if c==CREAM else "#fff"}">{lab}</text>')
# coffee mug on the right
A(f'<rect x="770" y="1020" width="78" height="80" rx="10" fill="{CREAM}" {sw}/>'
  f'<path d="M848,1040 q34,0 34,24 q0,24 -34,24" fill="none" {sw}/>'
  f'<path d="M790,1000 q-12,-18 0,-34 q12,-16 0,-34" fill="none" {sw} stroke-width="4"/>'
  f'<path d="M822,1000 q-12,-18 0,-34 q12,-16 0,-34" fill="none" {sw} stroke-width="4"/>')

A('</g>')
svg = f'<svg width="{W}" height="{H}" style="position:absolute;left:0;top:0">' + ''.join(s) + '</svg>'
kw = ''.join(f'<span>{w}</span>' for w in ['프리필', '디코드', 'KV 캐시', '배치', '양자화'])
html = f'''<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:"Jua";src:url(fonts/Jua-Regular.ttf)}}
@font-face{{font-family:"Black Han Sans";src:url(fonts/BlackHanSans-Regular.ttf)}}
html,body{{margin:0}}
.c{{position:relative;width:{W}px;height:{H}px;background:{BG};overflow:hidden;color:{K}}}
.t{{position:absolute;left:74px;top:122px;transform:rotate(-4deg);transform-origin:left top;font-family:"Black Han Sans";line-height:.98;
   -webkit-text-stroke:0;paint-order:stroke fill;text-shadow:0 0 0 #fff}}
.t div{{font-size:174px;letter-spacing:-.02em;-webkit-text-stroke:14px #fff;paint-order:stroke fill;text-shadow:10px 10px 0 {COR}}}
.t .b{{text-shadow:10px 10px 0 {K}}}
.t .b{{font-size:218px;color:{COR}}}
.sub{{position:absolute;left:96px;top:494px;transform:rotate(-3deg);font-family:"Jua";font-size:38px;color:{CREAM};background:{K};padding:8px 22px 6px;box-shadow:7px 7px 0 {COR}}}
.kw{{position:absolute;left:70px;right:70px;top:1242px;display:flex;justify-content:space-between;font-family:"Jua";font-size:30px}}
.kw span{{background:{CREAM};border:4px solid {K};border-radius:40px;padding:8px 20px 4px;box-shadow:5px 5px 0 {K}}}
.kw span:nth-child(2n){{background:{K};color:{CREAM}}}
.ft{{position:absolute;left:70px;right:70px;bottom:60px;display:flex;justify-content:space-between;align-items:center;font-family:"Black Han Sans";font-size:28px;border-top:4px solid {K};padding-top:20px}}
.ft i{{font-style:normal;font-family:"Jua";font-size:24px}}
</style></head><body><div class="c">
{svg}
<div class="t"><div>LLM 서빙</div><div class="b">실전</div></div>
<div class="sub">추론 엔진 안에서 일어나는 일</div>
<div class="kw">{kw}</div>
<div class="ft"><span>froggydisk</span><i>요청이 들어와서 토큰이 나가기까지</i></div>
</div></body></html>'''
open('/private/tmp/claude-501/s/725431134489/scratchpad/cover-T.html', 'w').write(html)
