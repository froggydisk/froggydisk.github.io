"""『행렬 기하학』 표지. 렌더링한 장면 위에 글자를 얹는다.

장면 cover-scene.webp는 cover_scene.py로 렌더링한다.
python3 books/matrix-geometry/gen_cover.py <출력.html> 로 HTML을 만들고,
헤드리스 크롬으로 1054x1492를 찍어 cwebp -q 90으로 public/img/matrix-geometry-cover.webp에 둔다.
"""
import pathlib
import sys

W, H = 1054, 1492
here = pathlib.Path(__file__).resolve()
html = f'''<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="{(here.parents[2] / 'src/styles/pretendard.css').as_uri()}"><style>
html,body{{margin:0}}body{{width:{W}px;height:{H}px;overflow:hidden}}
.c{{position:relative;width:{W}px;height:{H}px;overflow:hidden;font-family:"Pretendard Variable",Pretendard,sans-serif;color:#f6efe3}}
img{{position:absolute;inset:0;width:{W}px;height:{H}px;filter:contrast(1.16) saturate(1.1) brightness(.94)}}
h1{{position:absolute;left:78px;top:164px;margin:0;font-size:160px;font-weight:800;letter-spacing:-.05em;line-height:1;white-space:nowrap}}
.sub{{position:absolute;left:86px;top:354px;font-size:38px;font-weight:500;letter-spacing:-.02em;color:#c9c2ba;white-space:nowrap}}
.by{{position:absolute;right:84px;bottom:66px;font-size:28px;font-weight:700;letter-spacing:-.01em;color:#e6ded2}}
</style></head><body><div class="c">
<img src="{(here.parent / 'cover-scene.webp').as_uri()}">
<h1>행렬 기하학</h1>
<div class="sub">벡터와 기저에서 행렬의 공간까지</div>
<div class="by">froggydisk</div>
</div></body></html>'''
pathlib.Path(sys.argv[1]).write_text(html, encoding='utf-8')
