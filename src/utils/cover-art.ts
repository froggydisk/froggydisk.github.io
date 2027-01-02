/**
 * 글 내용에 맞춰 손으로 짠 커버 (2026-12).
 *
 * 자동 커버(cover.ts)와 같은 재료만 쓴다 — 태그 계열 팔레트, 납작한 원·둥근 판·선, 아이보리·잉크 포인트,
 * 그 위에 PostCover가 그레인을 덮는다. 다른 점은 도형의 배치가 글의 핵심 그림이라는 것뿐이다.
 * 여기 등록된 슬러그는 frontmatter `image`가 있어도 이 그림을 커버로 쓴다 (`image`는 OG 이미지로 남는다).
 *
 * 좌표계는 1600 × 1000. 글 머리는 2:1로 가운데를 잘라 쓰므로(위아래 100씩 잘림) 중요한 도형은 y 120~880에 둔다.
 * `still: true`인 도형은 떠다니지 않는다. 틀 안에 든 세부가 제각각 움직이면 틀 밖으로 삐져나와 보여서다.
 */
import type { Palette, Shape } from './cover';

const IVORY = '#faf9f5';
const INK = '#141413';
const PAPER = '#ebe5d8';

const AI = { bg: '#cc785c', tone: '#e6ad94', deep: '#6e3522' };
const INFRA = { bg: '#6a87a5', tone: '#a9bdd2', deep: '#283d53' };
const DATA = { bg: '#977aa0', tone: '#c9b4cd', deep: '#47304e' };

type Art = { p: Palette; shapes: Shape[] };

/** revert the revert — main·develop 두 줄, 핫픽스 → revert(빈 원) → revert of revert(다시 채운 원) */
function gitRevert(): Art {
  const p = INFRA;
  const s: Shape[] = [];
  const main = 600, dev = 330;
  // 두 브랜치 줄
  s.push({ k: 'rect', x: 100, y: dev - 6, w: 1400, h: 12, rx: 6, fill: p.tone, still: true });
  s.push({ k: 'rect', x: 100, y: main - 8, w: 1400, h: 16, rx: 8, fill: IVORY, still: true });
  // develop에서 main으로 내려오는 merge — 이 merge가 핫픽스를 지웠다
  s.push({ k: 'path', d: `M 940 ${dev} C 1040 ${dev}, 1020 ${main}, 1140 ${main}`, stroke: p.tone, sw: 12, still: true });
  // develop 커밋
  for (const x of [240, 480, 720, 940]) s.push({ k: 'circle', cx: x, cy: dev, r: 22, fill: p.tone, still: true });
  // main 커밋
  s.push({ k: 'circle', cx: 230, cy: main, r: 30, fill: INK, still: true });
  // 핫픽스: 아이보리로 채운 원
  s.push({ k: 'circle', cx: 470, cy: main, r: 54, fill: IVORY, stroke: INK, sw: 8, still: true });
  // revert: 속이 빈 원 (지워진 핫픽스)
  s.push({ k: 'circle', cx: 800, cy: main, r: 54, fill: p.bg, stroke: IVORY, sw: 12, still: true });
  // revert of revert: 다시 채워진 원
  s.push({ k: 'circle', cx: 1140, cy: main, r: 54, fill: p.deep, stroke: IVORY, sw: 12, still: true });
  s.push({ k: 'circle', cx: 1140, cy: main, r: 20, fill: IVORY, still: true });
  s.push({ k: 'circle', cx: 1370, cy: main, r: 30, fill: INK, still: true });
  // 되돌리고 다시 되돌리는 두 번의 호 — 아래로 한 번, 위로 한 번
  s.push({ k: 'path', d: `M 470 ${main + 80} Q 635 ${main + 250} 800 ${main + 80}`, stroke: INK, sw: 8 });
  s.push({ k: 'path', d: `M 800 ${main - 80} Q 970 ${main - 250} 1140 ${main - 80}`, stroke: INK, sw: 8 });
  // 장식: 오른쪽 위 원, 왼쪽 아래 작은 점
  s.push({ k: 'circle', cx: 1360, cy: 170, r: 64, fill: p.deep });
  s.push({ k: 'circle', cx: 300, cy: 820, r: 22, fill: IVORY });
  return { p, shapes: s };
}

/** Offset vs Cursor — 세고 버리는 위쪽 행들, 진한 페이지 창, 곧장 날아드는 커서 */
function pagination(): Art {
  const p = { bg: PAPER, tone: DATA.tone, deep: DATA.deep };
  const s: Shape[] = [];
  const x = 300, w = 600, h = 56, gap = 18, y0 = 150, n = 9, page = 6;
  for (let i = 0; i < n; i++) {
    const y = y0 + i * (h + gap);
    const inPage = i >= page;
    s.push({ k: 'rect', x, y, w, h, rx: 14, fill: inPage ? (i === page ? DATA.deep : DATA.bg) : DATA.tone, still: true });
    // 행 안의 값 막대
    s.push({ k: 'rect', x: x + 28, y: y + 21, w: inPage ? 220 : 160 + ((i * 53) % 120), h: 14, rx: 7, fill: inPage ? IVORY : PAPER, still: true });
    // 왼쪽 눈금: OFFSET이 하나씩 세고 지나간 자리
    if (!inPage) s.push({ k: 'circle', cx: x - 70, cy: y + h / 2, r: 10, fill: DATA.bg, still: true });
  }
  const top = y0 + page * (h + gap);
  // 세면서 내려간 선
  s.push({ k: 'rect', x: x - 74, y: y0 + h / 2, w: 8, h: top - y0, rx: 4, fill: DATA.bg, still: true });
  // 페이지 창
  s.push({ k: 'rect', x: x - 22, y: top - 20, w: w + 44, h: 3 * (h + gap) + 22, rx: 24, stroke: INK, sw: 7, still: true });
  // 커서: 오른쪽 위에서 첫 행으로 곧장
  s.push({ k: 'path', d: `M 1300 230 C 1300 520, 1120 ${top + h / 2}, ${x + w + 40} ${top + h / 2}`, stroke: INK, sw: 9 });
  s.push({ k: 'circle', cx: 1300, cy: 220, r: 46, fill: INK });
  s.push({ k: 'circle', cx: 1300, cy: 220, r: 16, fill: IVORY });
  s.push({ k: 'circle', cx: x + w + 40, cy: top + h / 2, r: 16, fill: INK });
  // 장식
  s.push({ k: 'circle', cx: 1260, cy: 760, r: 110, fill: DATA.tone });
  s.push({ k: 'circle', cx: 1400, cy: 820, r: 30, fill: DATA.deep });
  return { p, shapes: s };
}

/** 해시한 컬럼은 되돌릴 수 없다 — 평문 → 함수 → 다이제스트, 돌아가는 호는 끊겨 있다 */
function oneWayHash(): Art {
  const p = { bg: DATA.tone, tone: DATA.bg, deep: DATA.deep };
  const s: Shape[] = [];
  const cy = 540;
  // 평문 카드
  s.push({ k: 'rect', x: 150, y: cy - 170, w: 300, h: 340, rx: 28, fill: IVORY, still: true });
  for (const [i, lw] of [190, 240, 150, 210].entries()) s.push({ k: 'rect', x: 196, y: cy - 110 + i * 64, w: lw, h: 18, rx: 9, fill: INK, still: true });
  // 한쪽 방향 화살표
  s.push({ k: 'rect', x: 470, y: cy - 7, w: 620, h: 14, rx: 7, fill: INK, still: true });
  s.push({ k: 'path', d: `M 1060 ${cy - 44} L 1110 ${cy} L 1060 ${cy + 44}`, stroke: INK, sw: 14, still: true });
  // 해시 함수
  s.push({ k: 'circle', cx: 780, cy, r: 170, fill: DATA.bg, still: true });
  s.push({ k: 'circle', cx: 780, cy, r: 72, fill: DATA.deep, still: true });
  s.push({ k: 'circle', cx: 780, cy, r: 22, fill: IVORY, still: true });
  // 다이제스트: 섞인 칸
  const cells = 'DIKD' + 'KDIT' + 'ITDK' + 'DKTI';
  const col = { D: DATA.deep, I: IVORY, K: INK, T: DATA.bg } as const;
  for (let i = 0; i < 16; i++) {
    const c = i % 4, r = Math.floor(i / 4);
    s.push({ k: 'rect', x: 1160 + c * 72, y: cy - 140 + r * 72, w: 58, h: 58, rx: 10, fill: col[cells[i] as keyof typeof col], still: true });
  }
  // 돌아가려는 호 — 꼭대기에서 끊긴다
  s.push({ k: 'path', d: `M 1300 ${cy - 200} Q 1200 150 880 160`, stroke: DATA.deep, sw: 10 });
  s.push({ k: 'path', d: `M 680 160 Q 400 150 300 ${cy - 200}`, stroke: DATA.deep, sw: 10 });
  s.push({ k: 'path', d: 'M 752 132 L 808 188 M 808 132 L 752 188', stroke: INK, sw: 12, still: true });
  // HMAC의 키
  s.push({ k: 'circle', cx: 700, cy: 820, r: 34, stroke: INK, sw: 13 });
  s.push({ k: 'rect', x: 734, y: 813, w: 150, h: 14, rx: 7, fill: INK, still: true });
  s.push({ k: 'rect', x: 846, y: 827, w: 14, h: 34, rx: 4, fill: INK, still: true });
  s.push({ k: 'rect', x: 816, y: 827, w: 14, h: 24, rx: 4, fill: INK, still: true });
  // 장식
  s.push({ k: 'circle', cx: 1420, cy: 820, r: 46, fill: IVORY });
  return { p, shapes: s };
}

/** AI는 개발 언어를 어떻게 바꾸고 있는가 — 어셈블리 판 위에 코드 판, 그 위에 말(스펙) */
function compileTarget(): Art {
  const p = { bg: PAPER, tone: AI.tone, deep: AI.deep };
  const s: Shape[] = [];
  // 맨 아래: 어셈블리. 짧은 명령이 빽빽하다
  s.push({ k: 'rect', x: 250, y: 680, w: 1100, h: 170, rx: 22, fill: AI.deep, still: true });
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 12; c++) {
      const w = 40 + ((c * 7 + r * 13) % 4) * 12;
      s.push({ k: 'rect', x: 300 + c * 84, y: 712 + r * 40, w, h: 14, rx: 7, fill: (c + r) % 5 ? AI.tone : IVORY, still: true });
    }
  // 가운데: 고수준 코드. 들여쓴 줄 몇 개
  s.push({ k: 'rect', x: 370, y: 470, w: 860, h: 170, rx: 22, fill: AI.bg, still: true });
  for (const [i, [ind, lw]] of [[0, 360], [60, 480], [60, 300], [0, 200]].entries())
    s.push({ k: 'rect', x: 420 + ind, y: 500 + i * 32, w: lw, h: 16, rx: 8, fill: i === 1 ? INK : IVORY, still: true });
  // 맨 위: 사람의 말 — 말풍선
  s.push({ k: 'rect', x: 500, y: 220, w: 600, h: 190, rx: 95, fill: IVORY, stroke: INK, sw: 7, still: true });
  // 꼬리는 풍선 뒤에 그린다. 위끝을 풍선 안(y 398)에서 시작해 채우기가 풍선 테두리의 이음매를 덮는다
  s.push({ k: 'path', d: 'M 650 398 L 616 462 L 712 398', fill: IVORY, stroke: INK, sw: 7, still: true });
  for (const [i, lw] of [380, 260].entries()) s.push({ k: 'rect', x: 600, y: 278 + i * 44, w: lw, h: 18, rx: 9, fill: INK, still: true });
  // 층을 내려가는 화살표 (사람이 쓰는 쪽에서 기계가 받는 쪽으로)
  for (const y of [436, 648]) s.push({ k: 'path', d: `M 1260 ${y - 14} L 1290 ${y + 14} L 1320 ${y - 14}`, stroke: INK, sw: 10 });
  // 장식: 해와 작은 점
  s.push({ k: 'circle', cx: 1340, cy: 230, r: 74, fill: AI.bg });
  s.push({ k: 'circle', cx: 250, cy: 260, r: 28, fill: INK });
  return { p, shapes: s };
}

/** LLM에서 KV 캐시는 얼마나 생길까 — GPU 메모리 안의 가중치 덩어리와 요청별로 흩어진 KV 페이지 */
function kvCache(): Art {
  const p = AI;
  const s: Shape[] = [];
  const fx = 180, fy = 190, fw = 1240, fh = 620;
  // GPU 메모리 틀
  s.push({ k: 'rect', x: fx, y: fy, w: fw, h: fh, rx: 32, fill: AI.tone, stroke: INK, sw: 8, still: true });
  // 가중치
  s.push({ k: 'rect', x: fx + 34, y: fy + 34, w: 420, h: fh - 68, rx: 20, fill: AI.deep, still: true });
  for (let i = 0; i < 5; i++) s.push({ k: 'rect', x: fx + 74, y: fy + 84 + i * 96, w: 340, h: 14, rx: 7, fill: AI.bg, still: true });
  // KV 페이지: 요청 A(아이보리)·B(잉크)·C(클레이)가 블록 단위로 흩어져 있고 뒤쪽은 비어 있다
  const map = 'AABACCBA' + 'CABBACAC' + 'BACA.BC.' + 'AC..B...' + '.A......' + '........';
  const col = { A: IVORY, B: INK, C: AI.bg } as const;
  const cw = 72, gap = 16, gx = fx + 34 + 420 + 40, gy = fy + 40;
  for (let i = 0; i < map.length; i++) {
    const c = i % 8, r = Math.floor(i / 8), k = map[i];
    const x = gx + c * (cw + gap), y = gy + r * (cw + 18);
    s.push(
      k === '.'
        ? { k: 'rect', x, y, w: cw, h: cw, rx: 12, stroke: AI.bg, sw: 5, still: true }
        : { k: 'rect', x, y, w: cw, h: cw, rx: 12, fill: col[k as keyof typeof col], still: true },
    );
  }
  // 장식: 바깥의 해와 점
  s.push({ k: 'circle', cx: 1470, cy: 150, r: 54, fill: IVORY });
  s.push({ k: 'circle', cx: 130, cy: 880, r: 26, fill: INK });
  return { p, shapes: s };
}

const ML = { bg: '#d3a04a', tone: '#ecca8c', deep: '#6f4f19' };

/** 제목 줄에 점 세 개가 있는 창. 터미널·브라우저 공통 */
function win(s: Shape[], x: number, y: number, w: number, h: number, fill: string, bar: string, dot: string) {
  s.push({ k: 'rect', x, y, w, h, rx: 18, fill, still: true });
  s.push({ k: 'rect', x, y, w, h: 44, rx: 18, fill: bar, still: true });
  s.push({ k: 'rect', x, y: y + 26, w, h: 18, rx: 0, fill: bar, still: true });
  for (let i = 0; i < 3; i++) s.push({ k: 'circle', cx: x + 30 + i * 24, cy: y + 22, r: 7, fill: dot, still: true });
}

/** GPU Unknown Error — 팬 두 개 달린 카드와 물음표 */
function unknownGpu(): Art {
  const p = ML;
  const s: Shape[] = [];
  // 카드 몸체와 금색 단자
  s.push({ k: 'rect', x: 200, y: 300, w: 860, h: 380, rx: 32, fill: ML.deep, still: true });
  for (let i = 0; i < 14; i++) s.push({ k: 'rect', x: 330 + i * 44, y: 680, w: 26, h: 50, rx: 4, fill: ML.tone, still: true });
  s.push({ k: 'rect', x: 200, y: 300, w: 860, h: 40, rx: 20, fill: INK, still: true });
  // 팬: 날개 세 장. 팬마다 뒤판·날개·축을 고정하고 날개 묶음만 따로 그린다
  for (const cx of [430, 830]) {
    const cy = 505;
    s.push({ k: 'circle', cx, cy, r: 140, fill: ML.tone, still: true });
    for (let j = 0; j < 3; j++) {
      const a = (j * 2 * Math.PI) / 3 + 0.4;
      const x1 = cx + Math.cos(a) * 118, y1 = cy + Math.sin(a) * 118;
      const qa = a + 0.9, qx = cx + Math.cos(qa) * 70, qy = cy + Math.sin(qa) * 70;
      s.push({ k: 'path', d: `M ${cx} ${cy} Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`, stroke: ML.deep, sw: 30, still: true });
    }
    s.push({ k: 'circle', cx, cy, r: 34, fill: INK, still: true });
  }
  // 물음표: 상태를 못 읽는다
  s.push({ k: 'path', d: 'M 1210 360 Q 1210 270 1300 270 Q 1390 270 1390 355 Q 1390 420 1300 445 L 1300 520', stroke: INK, sw: 30 });
  s.push({ k: 'circle', cx: 1300, cy: 600, r: 22, fill: INK });
  // 장식
  s.push({ k: 'circle', cx: 1380, cy: 820, r: 60, fill: IVORY });
  s.push({ k: 'circle', cx: 200, cy: 180, r: 26, fill: ML.tone });
  return { p, shapes: s };
}

/** AI 코딩 에이전트 시대, 개발자는 오케스트레이터가 된다 — 한 사람과 네 개의 터미널 */
function orchestrator(): Art {
  const p = { bg: AI.deep, tone: AI.bg, deep: AI.tone };
  const s: Shape[] = [];
  const cx = 800, cy = 520;
  const wins: [number, number, number][] = [[170, 160, 0.8], [1070, 160, 0.45], [170, 640, 0.3], [1070, 640, 1]];
  // 사람에서 창으로 가는 줄 (창보다 먼저)
  for (const [x, y] of wins) s.push({ k: 'path', d: `M ${cx} ${cy} L ${x + 180} ${y + 100}`, stroke: AI.bg, sw: 6, still: true });
  for (const [x, y, prog] of wins) {
    win(s, x, y, 360, 200, IVORY, AI.tone, AI.deep);
    s.push({ k: 'rect', x: x + 30, y: y + 72, w: 200, h: 12, rx: 6, fill: INK, still: true });
    s.push({ k: 'rect', x: x + 30, y: y + 100, w: 140, h: 12, rx: 6, fill: AI.tone, still: true });
    // 진행 막대: 에이전트마다 다른 진척
    s.push({ k: 'rect', x: x + 30, y: y + 150, w: 300, h: 16, rx: 8, fill: '#ebe5d8', still: true });
    s.push({ k: 'rect', x: x + 30, y: y + 150, w: 300 * prog, h: 16, rx: 8, fill: prog === 1 ? INK : AI.bg, still: true });
  }
  // 가운데의 개발자
  s.push({ k: 'circle', cx, cy, r: 110, fill: AI.bg, stroke: IVORY, sw: 8 });
  // 머리와 어깨. 어깨를 선으로 그리면 입처럼 보여 찡그린 얼굴이 된다 — 채운 반구로 둔다
  s.push({ k: 'circle', cx, cy: cy - 30, r: 32, fill: IVORY });
  s.push({ k: 'path', d: `M ${cx - 60} ${cy + 62} Q ${cx - 60} ${cy + 10} ${cx} ${cy + 10} Q ${cx + 60} ${cy + 10} ${cx + 60} ${cy + 62} Z`, fill: IVORY });
  return { p, shapes: s };
}

/** 하네스 엔지니어링 — 모델을 감싼 프롬프트·컨텍스트·하네스, 하네스에서 뻗은 고삐 */
function harness(): Art {
  const p = { bg: PAPER, tone: AI.tone, deep: AI.deep };
  const s: Shape[] = [];
  const cx = 900, cy = 500;
  // 고삐: 왼쪽 손잡이까지
  s.push({ k: 'path', d: `M ${cx - 250} ${cy - 60} C 600 300, 400 330, 250 440`, stroke: INK, sw: 10, still: true });
  s.push({ k: 'path', d: `M ${cx - 250} ${cy + 60} C 600 700, 400 640, 250 560`, stroke: INK, sw: 10, still: true });
  s.push({ k: 'rect', x: 200, y: 420, w: 60, h: 160, rx: 30, fill: AI.deep, still: true });
  // 바깥 고리(하네스): 끊긴 두꺼운 띠
  s.push({ k: 'circle', cx, cy, r: 270, fill: AI.tone, still: true });
  s.push({ k: 'circle', cx, cy, r: 240, fill: PAPER, still: true });
  for (const a of [0, 90, 180, 270]) {
    const r = (a * Math.PI) / 180;
    s.push({ k: 'circle', cx: cx + Math.cos(r) * 255, cy: cy + Math.sin(r) * 255, r: 34, fill: AI.deep, still: true });
  }
  // 컨텍스트 고리
  s.push({ k: 'circle', cx, cy, r: 190, fill: AI.bg, still: true });
  // 프롬프트 고리
  s.push({ k: 'circle', cx, cy, r: 130, fill: IVORY, still: true });
  // 모델: 칩 모양. 원으로 두면 고리와 겹쳐 눈처럼 보였다
  s.push({ k: 'rect', x: cx - 62, y: cy - 62, w: 124, h: 124, rx: 18, fill: INK, still: true });
  for (const d of [-30, 0, 30]) {
    s.push({ k: 'rect', x: cx + d - 6, y: cy - 84, w: 12, h: 168, rx: 4, fill: INK, still: true });
    s.push({ k: 'rect', x: cx - 84, y: cy + d - 6, w: 168, h: 12, rx: 4, fill: INK, still: true });
  }
  s.push({ k: 'rect', x: cx - 30, y: cy - 30, w: 60, h: 60, rx: 10, fill: AI.bg, still: true });
  // 장식
  s.push({ k: 'circle', cx: 1400, cy: 190, r: 56, fill: AI.bg });
  s.push({ k: 'circle', cx: 1330, cy: 820, r: 24, fill: INK });
  return { p, shapes: s };
}

/** 에이전트 오케스트레이션과 TDD — 대표 에이전트, 서브 에이전트 풀, 테스트로 돌아오는 고리 */
function agentTdd(): Art {
  const p = AI;
  const s: Shape[] = [];
  const top = { x: 720, y: 250 };
  const subs = [300, 510, 720, 930, 1140].map((x) => ({ x, y: 600 }));
  for (const c of subs) s.push({ k: 'path', d: `M ${top.x} ${top.y} C ${top.x} 440, ${c.x} 420, ${c.x} ${c.y}`, stroke: AI.deep, sw: 7, still: true });
  s.push({ k: 'circle', cx: top.x, cy: top.y, r: 96, fill: AI.deep, still: true });
  s.push({ k: 'circle', cx: top.x, cy: top.y, r: 40, fill: IVORY, still: true });
  subs.forEach((c, i) => {
    s.push({ k: 'circle', cx: c.x, cy: c.y, r: 58, fill: i === 2 ? INK : IVORY, still: true });
    s.push({ k: 'circle', cx: c.x, cy: c.y, r: 18, fill: i === 2 ? IVORY : AI.tone, still: true });
  });
  // 테스트 결과 줄: 체크 상자
  subs.forEach((c, i) => {
    s.push({ k: 'rect', x: c.x - 28, y: 720, w: 56, h: 56, rx: 12, fill: i === 3 ? AI.tone : IVORY, still: true });
    if (i !== 3) s.push({ k: 'path', d: `M ${c.x - 14} 748 L ${c.x - 3} 760 L ${c.x + 16} 734`, stroke: INK, sw: 8, still: true });
  });
  // 피드백 루프: 테스트에서 대표 에이전트로 되돌아가는 호
  s.push({ k: 'path', d: `M 1210 748 C 1420 748, 1420 250, ${top.x + 120} ${top.y}`, stroke: INK, sw: 9 });
  s.push({ k: 'path', d: `M ${top.x + 150} ${top.y - 28} L ${top.x + 116} ${top.y} L ${top.x + 150} ${top.y + 28}`, stroke: INK, sw: 9, still: true });
  s.push({ k: 'circle', cx: 220, cy: 220, r: 40, fill: AI.tone });
  return { p, shapes: s };
}

/** 상태 준비와 실행 계약 — fixture 서랍장에서 꺼낸 상태가 화면보다 먼저 놓인다 */
function stateProvisioning(): Art {
  const p = { bg: AI.tone, tone: AI.bg, deep: AI.deep };
  const s: Shape[] = [];
  // fixture 서랍장
  s.push({ k: 'rect', x: 180, y: 200, w: 360, h: 620, rx: 26, fill: AI.deep, still: true });
  const fills = [IVORY, AI.bg, IVORY, AI.bg];
  for (let i = 0; i < 4; i++) {
    s.push({ k: 'rect', x: 210, y: 230 + i * 146, w: 300, h: 120, rx: 14, fill: fills[i], still: true });
    s.push({ k: 'rect', x: 320, y: 280 + i * 146, w: 80, h: 18, rx: 9, fill: INK, still: true });
  }
  // 꺼내진 서랍 하나 → 화면으로
  s.push({ k: 'rect', x: 600, y: 376, w: 240, h: 120, rx: 14, fill: IVORY, stroke: INK, sw: 6 });
  s.push({ k: 'path', d: 'M 860 436 L 940 436', stroke: INK, sw: 12, still: true });
  s.push({ k: 'path', d: 'M 920 406 L 954 436 L 920 466', stroke: INK, sw: 12, still: true });
  // 테스트가 열리는 화면: 상태가 이미 채워져 있다
  win(s, 990, 220, 430, 440, IVORY, AI.bg, AI.deep);
  for (let i = 0; i < 4; i++) s.push({ k: 'rect', x: 1030, y: 300 + i * 74, w: 350, h: 54, rx: 12, fill: i < 3 ? AI.tone : 'none', stroke: i < 3 ? undefined : AI.bg, sw: i < 3 ? undefined : 5, still: true });
  // 실행 계약: 도장
  s.push({ k: 'circle', cx: 1360, cy: 700, r: 78, fill: INK, still: true });
  s.push({ k: 'path', d: 'M 1322 702 L 1350 730 L 1400 674', stroke: IVORY, sw: 14, still: true });
  s.push({ k: 'circle', cx: 700, cy: 780, r: 30, fill: IVORY });
  return { p, shapes: s };
}

/** 나를 기록한다는 것 — 쌓인 기록 중 일부는 흩어지고, 남은 것이 페르소나가 된다 */
function personaMemory(): Art {
  const p = { bg: PAPER, tone: AI.tone, deep: AI.deep };
  const s: Shape[] = [];
  // 기록 카드 묶음
  const cards: [number, number, string][] = [[200, 200, AI.tone], [240, 330, IVORY], [200, 460, AI.bg], [240, 590, IVORY]];
  for (const [x, y, f] of cards) {
    s.push({ k: 'rect', x, y, w: 380, h: 104, rx: 16, fill: f, stroke: f === IVORY ? INK : undefined, sw: f === IVORY ? 5 : undefined, still: true });
    s.push({ k: 'rect', x: x + 30, y: y + 32, w: 220, h: 14, rx: 7, fill: INK, still: true });
    s.push({ k: 'rect', x: x + 30, y: y + 60, w: 150, h: 14, rx: 7, fill: f === IVORY ? AI.tone : IVORY, still: true });
  }
  // 망각: 카드 하나가 점으로 부서진다
  const bits = [[640, 250], [690, 210], [720, 280], [780, 240], [830, 300], [880, 230], [760, 330]];
  bits.forEach(([x, y], i) => s.push({ k: 'circle', cx: x, cy: y, r: 22 - i * 2.4, fill: i % 2 ? AI.tone : AI.bg }));
  // 남은 기록이 페르소나로 모인다
  for (const y of [382, 512, 642]) s.push({ k: 'path', d: `M 640 ${y} C 820 ${y}, 880 520, 1020 520`, stroke: AI.deep, sw: 7, still: true });
  s.push({ k: 'circle', cx: 1180, cy: 520, r: 190, fill: AI.deep, still: true });
  s.push({ k: 'circle', cx: 1180, cy: 450, r: 62, fill: IVORY, still: true });
  s.push({ k: 'path', d: 'M 1070 640 Q 1070 535 1180 535 Q 1290 535 1290 640 Z', fill: IVORY, still: true });
  s.push({ k: 'circle', cx: 1420, cy: 230, r: 40, fill: AI.bg });
  return { p, shapes: s };
}

/** 에이전트에게 눈을 달아준다는 것 — 창 밖으로 삐져나온 상자와 그걸 보는 눈 */
function visualVerification(): Art {
  const p = AI;
  const s: Shape[] = [];
  win(s, 230, 230, 700, 560, IVORY, AI.tone, AI.deep);
  s.push({ k: 'rect', x: 280, y: 320, w: 280, h: 24, rx: 12, fill: INK, still: true });
  s.push({ k: 'rect', x: 280, y: 370, w: 600, h: 150, rx: 14, fill: AI.tone, still: true });
  // 창 밖으로 넘친 글 상자
  s.push({ k: 'rect', x: 280, y: 550, w: 820, h: 70, rx: 14, fill: AI.deep, still: true });
  s.push({ k: 'rect', x: 310, y: 576, w: 720, h: 18, rx: 9, fill: IVORY, still: true });
  s.push({ k: 'rect', x: 280, y: 650, w: 260, h: 90, rx: 14, fill: AI.tone, still: true });
  s.push({ k: 'rect', x: 570, y: 650, w: 260, h: 90, rx: 14, fill: AI.tone, still: true });
  // 넘친 자리 표시
  s.push({ k: 'circle', cx: 1100, cy: 585, r: 62, stroke: INK, sw: 8, still: true });
  // 눈
  const ex = 1210, ey = 300;
  s.push({ k: 'path', d: `M ${ex - 190} ${ey} Q ${ex} ${ey - 150} ${ex + 190} ${ey} Q ${ex} ${ey + 150} ${ex - 190} ${ey} Z`, fill: IVORY, stroke: INK, sw: 9 });
  s.push({ k: 'circle', cx: ex - 30, cy: ey + 14, r: 62, fill: AI.deep });
  s.push({ k: 'circle', cx: ex - 42, cy: ey + 22, r: 26, fill: INK });
  s.push({ k: 'circle', cx: ex - 20, cy: ey - 4, r: 9, fill: IVORY });
  s.push({ k: 'circle', cx: 1400, cy: 820, r: 36, fill: INK });
  return { p, shapes: s };
}

/** Human on the loop — 맥워스의 시계. 바늘이 한 칸(빈 점)을 건너뛰는 순간과, 시계 테두리 위에서 지켜보는 사람 */
function vigilanceClock(): Art {
  const p = { bg: AI.tone, tone: AI.bg, deep: AI.deep };
  const s: Shape[] = [];
  const cx = 800, cy = 500, R = 330, N = 20, dots = 256;
  const at = (i: number, r: number): [number, number] => {
    const a = (i / N) * Math.PI * 2 - Math.PI / 2;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  };
  // 장식은 뒤에 둔다
  s.push({ k: 'circle', cx: 1370, cy: 760, r: 96, fill: AI.bg });
  s.push({ k: 'circle', cx: 1300, cy: 240, r: 30, fill: AI.deep });
  s.push({ k: 'circle', cx: 220, cy: 720, r: 40, fill: IVORY });
  // 시계판. 테두리가 곧 루프다
  s.push({ k: 'circle', cx, cy, r: R, fill: IVORY, stroke: AI.deep, sw: 30, still: true });
  // 바늘은 5번 점에 있다. 3번 점에서 4번 점을 건너뛰고 왔다
  const now = 5, skipped = 4, before = 3;
  for (let i = 0; i < N; i++) {
    if (i === 17 || i === 18) continue; // 사람에 가려 조각만 삐져나오는 점
    const [x, y] = at(i, dots);
    if (i === now) s.push({ k: 'circle', cx: x, cy: y, r: 32, fill: AI.bg, still: true });
    else if (i === skipped) s.push({ k: 'circle', cx: x, cy: y, r: 20, fill: IVORY, stroke: AI.bg, sw: 9, still: true });
    else s.push({ k: 'circle', cx: x, cy: y, r: 15, fill: i < now ? INK : AI.tone, still: true });
  }
  // 직전 바늘 자리
  const [gx, gy] = at(before, dots - 56);
  s.push({ k: 'path', d: `M ${cx} ${cy} L ${gx.toFixed(1)} ${gy.toFixed(1)}`, stroke: AI.tone, sw: 16, still: true });
  // 바늘
  const [hx, hy] = at(now, dots - 58), [tx, ty] = at(now + N / 2, 70);
  s.push({ k: 'path', d: `M ${tx.toFixed(1)} ${ty.toFixed(1)} L ${hx.toFixed(1)} ${hy.toFixed(1)}`, stroke: INK, sw: 18, still: true });
  s.push({ k: 'circle', cx, cy, r: 30, fill: INK, still: true });
  // 테두리 위의 사람. orchestrator 커버와 같은 모양이다
  const [ux, uy] = at(17.2, R);
  s.push({ k: 'circle', cx: ux, cy: uy, r: 104, fill: AI.bg, stroke: IVORY, sw: 8, still: true });
  s.push({ k: 'circle', cx: ux, cy: uy - 28, r: 30, fill: IVORY, still: true });
  s.push({ k: 'path', d: `M ${ux - 56} ${uy + 58} Q ${ux - 56} ${uy + 10} ${ux} ${uy + 10} Q ${ux + 56} ${uy + 10} ${ux + 56} ${uy + 58} Z`, fill: IVORY, still: true });
  return { p, shapes: s };
}

/** 휴리스틱 학습 — 벽돌 깨기의 벽돌이 코드 줄이다. 막대는 공이 떨어질 곳에 미리 가 있다 */
function codeBreakout(): Art {
  const p = { bg: AI.deep, tone: AI.bg, deep: INK };
  const s: Shape[] = [];
  // 장식은 뒤에 둔다
  s.push({ k: 'circle', cx: 1420, cy: 690, r: 84, fill: AI.bg });
  s.push({ k: 'circle', cx: 170, cy: 640, r: 34, fill: AI.tone });
  // 코드 줄. 줄마다 [들여쓰기, 토막 길이들]. 색이 ''이면 공이 깨고 지나간 자리다
  const rows: [number, [number, string][]][] = [
    [0, [[150, AI.bg], [300, IVORY], [110, AI.tone], [230, IVORY]]],
    [1, [[210, IVORY], [120, AI.bg], [330, AI.tone], [170, IVORY]]],
    [2, [[120, AI.bg], [260, IVORY], [190, ''], [240, AI.tone]]],
    [2, [[300, AI.tone], [150, ''], [150, ''], [180, IVORY]]],
    [1, [[130, AI.bg], [240, IVORY]]],
  ];
  const h = 50, gap = 18, y0 = 150;
  rows.forEach(([indent, parts], r) => {
    let x = 270 + indent * 84;
    for (const [w, fill] of parts) {
      if (fill) s.push({ k: 'rect', x, y: y0 + r * (h + gap), w, h, rx: 14, fill, still: true });
      x += w + gap;
    }
  });
  // 공이 온 길과 떨어질 길
  s.push({ k: 'path', d: 'M 905 420 L 1010 560', stroke: AI.tone, sw: 9, still: true });
  for (let i = 1; i <= 4; i++) s.push({ k: 'circle', cx: 1040 + i * 30, cy: 600 + i * 40, r: 8, fill: AI.tone, still: true });
  s.push({ k: 'circle', cx: 1034, cy: 592, r: 34, fill: IVORY, still: true });
  // 막대
  s.push({ k: 'rect', x: 1060, y: 800, w: 270, h: 40, rx: 20, fill: IVORY, still: true });
  return { p, shapes: s };
}

/** Claude Conjectures — 흩어진 점(실마리) 사이에서 이어본 별자리(추측). 속이 찬 별 넷만 실험으로 확인했다 */
function conjectureStars(): Art {
  const p = { bg: AI.bg, tone: AI.tone, deep: AI.deep };
  const s: Shape[] = [];
  // 장식은 뒤에 둔다
  s.push({ k: 'circle', cx: 1400, cy: 250, r: 96, fill: AI.deep });
  // 별자리. 마지막 값이 true면 속을 채운다
  const stars: [number, number, boolean][] = [
    [260, 640, false], [430, 430, true], [640, 520, false], [800, 300, true], [960, 470, false],
    [1130, 620, true], [1330, 560, false], [860, 720, true], [610, 760, false],
  ];
  const links: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [4, 7], [7, 8]];
  // 실마리: 별과 선, 장식을 피해 흩뿌린 작은 점
  const far = (x: number, y: number) =>
    Math.hypot(x - 1400, y - 250) > 130 &&
    links.every(([a, b]) => {
      const [x1, y1] = stars[a], [x2, y2] = stars[b];
      const t = Math.max(0, Math.min(1, ((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / ((x2 - x1) ** 2 + (y2 - y1) ** 2)));
      return Math.hypot(x - x1 - t * (x2 - x1), y - y1 - t * (y2 - y1)) > 62;
    });
  for (let r = 0; r < 12; r++) {
    for (let c = 0; c < 19; c++) {
      const x = 50 + c * 84 + ((r * 37 + c * 53) % 46) - 23;
      const y = 50 + r * 82 + ((r * 61 + c * 29) % 42) - 21;
      if (far(x, y)) s.push({ k: 'circle', cx: x, cy: y, r: 5 + ((r * 7 + c * 5) % 3) * 2, fill: AI.tone, still: true });
    }
  }
  for (const [a, b] of links) s.push({ k: 'path', d: `M ${stars[a][0]} ${stars[a][1]} L ${stars[b][0]} ${stars[b][1]}`, stroke: AI.deep, sw: 7, still: true });
  for (const [x, y, done] of stars) s.push({ k: 'circle', cx: x, cy: y, r: done ? 40 : 30, fill: done ? IVORY : AI.bg, stroke: done ? undefined : IVORY, sw: done ? undefined : 9, still: true });
  return { p, shapes: s };
}

/** 루프 트랜스포머 — 레인 넷이 토큰, 레인을 가로지르는 판 셋이 레이어. 토큰들이 나란히 같은 레이어를 다시 지난다 */
function loopTrack(): Art {
  const p = AI;
  const s: Shape[] = [];
  const cx = 800, cy = 500, half = 270;
  const lanes = [150, 206, 262, 318];
  // 장식은 뒤에 둔다
  s.push({ k: 'circle', cx: 170, cy: 210, r: 54, fill: AI.deep });
  s.push({ k: 'circle', cx: 1450, cy: 800, r: 72, fill: AI.tone });
  s.push({ k: 'circle', cx: 1440, cy: 190, r: 24, fill: IVORY });
  // 트랙 바닥과 레인
  const track = (r: number) =>
    `M ${cx - half} ${cy - r} L ${cx + half} ${cy - r} A ${r} ${r} 0 0 1 ${cx + half} ${cy + r} L ${cx - half} ${cy + r} A ${r} ${r} 0 0 1 ${cx - half} ${cy - r} Z`;
  s.push({ k: 'path', d: track(234), stroke: AI.deep, sw: 236, still: true });
  for (const r of lanes) s.push({ k: 'path', d: track(r), stroke: AI.bg, sw: 8, still: true });
  // 레이어 셋. 위쪽 직선 구간의 레인을 모두 덮는다
  for (const x of [640, 800, 960]) s.push({ k: 'rect', x: x - 42, y: cy - 372, w: 84, h: 276, rx: 26, fill: IVORY, still: true });
  // 토큰 넷. 한 줄로 맞춰 함께 움직인다. 뒤의 옅은 점은 지나온 자리다
  const col = [AI.tone, IVORY, AI.bg, INK];
  lanes.forEach((r, i) => {
    s.push({ k: 'circle', cx: 960, cy: cy + r, r: 8, fill: AI.tone, still: true });
    s.push({ k: 'circle', cx: 880, cy: cy + r, r: 13, fill: AI.tone, still: true });
    s.push({ k: 'circle', cx: 780, cy: cy + r, r: 25, fill: col[i], stroke: IVORY, sw: 6, still: true });
  });
  // 가운데의 점 넷은 네 번의 반복. 지금 세 번째다
  for (let i = 0; i < 4; i++) {
    const x = cx - 120 + i * 80;
    s.push(i < 3 ? { k: 'circle', cx: x, cy, r: 20, fill: IVORY, still: true } : { k: 'circle', cx: x, cy, r: 17, fill: AI.bg, stroke: IVORY, sw: 6, still: true });
  }
  return { p, shapes: s };
}

/** AI 엔지니어를 위한 생물학 — 글자 띠(서열)가 같은 색 구슬로 이어지며 단백질로 접힌다. 빈 칸은 모델이 맞히는 글자 */
function biologyPrimer(): Art {
  const p = { bg: AI.deep, tone: AI.tone, deep: AI.deep };
  const s: Shape[] = [];
  const letters = [INK, AI.bg, AI.tone, AI.deep]; // 염기 네 종
  const order = [0, 1, 2, 1, 3, 0, 2, 3, 1, 0, 2, 2, 3, 1, 0, 3, 2, 1];
  const cy = 500;
  // 장식은 뒤에 둔다
  s.push({ k: 'circle', cx: 330, cy: 230, r: 70, fill: AI.bg });
  s.push({ k: 'circle', cx: 560, cy: 800, r: 30, fill: AI.tone });
  // 띠와 접힌 자리는 같은 아이보리라 한 덩어리로 이어진다
  s.push({ k: 'rect', x: -40, y: cy - 84, w: 1000, h: 168, rx: 0, fill: IVORY, still: true });
  s.push({ k: 'circle', cx: 1130, cy, r: 352, fill: IVORY, still: true });
  // 접히는 길: 띠의 끝에서 시작하는 매끄러운 곡선 (Catmull-Rom)
  const way: [number, number][] = [
    [700, cy], [840, cy], [930, 420], [985, 300], [1105, 255], [1185, 345], [1120, 450], [1010, 545],
    [1000, 670], [1110, 745], [1225, 690], [1225, 570], [1270, 460], [1380, 440], [1400, 560], [1340, 660],
  ];
  const line: [number, number][] = [];
  for (let i = 1; i < way.length - 2; i++) {
    const [a, b, c, d] = [way[i - 1], way[i], way[i + 1], way[i + 2]];
    for (let t = 0; t < 1; t += 0.02) {
      const f = (n: 0 | 1) =>
        0.5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t ** 3);
      line.push([f(0), f(1)]);
    }
  }
  s.push({ k: 'path', d: `M -40 ${cy} L ${line.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ')}`, stroke: INK, sw: 9, still: true });
  // 서열: 네모 칸. 하나는 비어 있다
  for (let i = 0; i < 7; i++) {
    const x = 20 + i * 116;
    const masked = i === 4;
    s.push({ k: 'rect', x, y: cy - 44, w: 88, h: 88, rx: 16, fill: masked ? IVORY : letters[order[i]], stroke: masked ? AI.bg : undefined, sw: masked ? 9 : undefined, still: true });
  }
  // 구조: 같은 간격으로 꿴 구슬
  let acc = 0, n = 7;
  for (let i = 1; i < line.length; i++) {
    acc += Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]);
    if (acc >= 74) {
      acc = 0;
      s.push({ k: 'circle', cx: line[i][0], cy: line[i][1], r: 28, fill: letters[order[n++ % order.length]], still: true });
    }
  }
  return { p, shapes: s };
}

/** 임베딩 벡터 공간 — 텅 빈 공간, 몇 안 되는 점, 평행한 두 화살표 (왕 - 남자 + 여자 ≈ 여왕) */
function embeddingSpace(): Art {
  const p = { bg: AI.deep, tone: AI.bg, deep: AI.tone };
  const s: Shape[] = [];
  const ox = 360, oy = 760;
  // 세 축
  s.push({ k: 'rect', x: ox, y: oy - 4, w: 1060, h: 8, rx: 4, fill: AI.bg, still: true });
  s.push({ k: 'rect', x: ox - 4, y: 140, w: 8, h: oy - 140, rx: 4, fill: AI.bg, still: true });
  s.push({ k: 'path', d: `M ${ox} ${oy} L 150 930`, stroke: AI.bg, sw: 8, still: true });
  // 드문드문 놓인 점: 공간 대부분이 비어 있다
  const dust = [[560, 260], [1250, 220], [1340, 560], [500, 620], [980, 680], [1120, 380], [720, 180]];
  for (const [x, y] of dust) s.push({ k: 'circle', cx: x, cy: y, r: 9, fill: AI.bg });
  // 남자→여자, 왕→여왕: 같은 방향 같은 길이
  const pts = { man: [700, 560], woman: [980, 500], king: [760, 340], queen: [1040, 280] };
  for (const [a, b] of [['man', 'woman'], ['king', 'queen']] as const) {
    const [x1, y1] = pts[a], [x2, y2] = pts[b];
    s.push({ k: 'path', d: `M ${x1} ${y1} L ${x2 - 40} ${y2 + 9}`, stroke: IVORY, sw: 9, still: true });
    s.push({ k: 'path', d: `M ${x2 - 66} ${y2 - 18} L ${x2 - 34} ${y2 + 8} L ${x2 - 56} ${y2 + 40}`, stroke: IVORY, sw: 9, still: true });
  }
  s.push({ k: 'path', d: `M 700 560 L 760 340 M 980 500 L 1040 280`, stroke: AI.bg, sw: 5, still: true });
  s.push({ k: 'circle', cx: 700, cy: 560, r: 30, fill: AI.tone, still: true });
  s.push({ k: 'circle', cx: 980, cy: 500, r: 30, fill: AI.tone, still: true });
  s.push({ k: 'circle', cx: 760, cy: 340, r: 30, fill: IVORY, still: true });
  s.push({ k: 'circle', cx: 1040, cy: 280, r: 30, fill: IVORY, stroke: AI.bg, sw: 10, still: true });
  s.push({ k: 'circle', cx: 1360, cy: 150, r: 46, fill: AI.tone });
  return { p, shapes: s };
}

/** 모델 부채 — 싼 모델 위로 쌓이는 후처리·프롬프트 수정·사람 검수, 옆의 비싼 모델 한 덩어리 */
function modelDebt(): Art {
  const p = { bg: PAPER, tone: AI.tone, deep: AI.deep };
  const s: Shape[] = [];
  const base = 820;
  s.push({ k: 'rect', x: 180, y: base, w: 1240, h: 10, rx: 5, fill: INK, still: true });
  // 싼 모델: 작은 덩어리
  s.push({ k: 'rect', x: 330, y: base - 110, w: 300, h: 110, rx: 14, fill: AI.bg, still: true });
  // 그 위에 쌓인 부채 — 층마다 조금씩 어긋난다
  const debt: [number, number, string][] = [[340, 120, AI.tone], [320, 90, INK], [350, 130, AI.deep], [330, 100, AI.tone], [345, 80, INK]];
  let y = base - 110;
  debt.forEach(([x, h, f], i) => {
    y -= h + 10;
    s.push({ k: 'rect', x: x + (i % 2 ? 14 : -10), y, w: 290, h, rx: 14, fill: f, still: true });
  });
  // 비싼 모델: 한 덩어리지만 더 낮다
  s.push({ k: 'rect', x: 900, y: base - 380, w: 300, h: 380, rx: 14, fill: AI.deep, still: true });
  s.push({ k: 'rect', x: 940, y: base - 330, w: 120, h: 18, rx: 9, fill: IVORY, still: true });
  // 높이 비교 점선 대신 굵은 눈금 두 개
  s.push({ k: 'rect', x: 690, y: y - 2, w: 120, h: 10, rx: 5, fill: AI.bg });
  s.push({ k: 'rect', x: 1230, y: base - 384, w: 120, h: 10, rx: 5, fill: AI.bg });
  // 동전
  s.push({ k: 'circle', cx: 1290, cy: 230, r: 70, fill: AI.bg });
  s.push({ k: 'circle', cx: 1290, cy: 230, r: 40, stroke: IVORY, sw: 8 });
  return { p, shapes: s };
}

/** 나를 컴파일한다는 것 — 흩어진 원자료가 서로 링크된 위키 문서로 정리된다 */
function compilingMyself(): Art {
  const p = { bg: AI.tone, tone: AI.bg, deep: AI.deep };
  const s: Shape[] = [];
  // 원자료: 크기와 색이 제각각인 쪽지
  const raw: [number, number, number, number, string][] = [
    [170, 210, 200, 130, IVORY], [400, 170, 150, 110, AI.bg], [210, 380, 150, 170, AI.deep],
    [390, 330, 190, 120, IVORY], [180, 600, 230, 110, AI.bg], [430, 500, 140, 200, IVORY],
  ];
  for (const [x, y, w, h, f] of raw) {
    s.push({ k: 'rect', x, y, w, h, rx: 14, fill: f });
  }
  // 컴파일
  s.push({ k: 'path', d: 'M 640 380 L 720 460 L 640 540', stroke: INK, sw: 18, still: true });
  s.push({ k: 'path', d: 'M 720 380 L 800 460 L 720 540', stroke: INK, sw: 18, still: true });
  // 위키 문서: 제목 줄과 서로 이어진 항목
  s.push({ k: 'rect', x: 860, y: 160, w: 560, h: 680, rx: 26, fill: IVORY, still: true });
  s.push({ k: 'rect', x: 910, y: 210, w: 260, h: 26, rx: 13, fill: INK, still: true });
  const nodes = [[960, 340], [1180, 330], [1060, 480], [1300, 520], [960, 640], [1200, 700]];
  for (const [a, b] of [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [4, 5], [3, 5]])
    s.push({ k: 'path', d: `M ${nodes[a][0]} ${nodes[a][1]} L ${nodes[b][0]} ${nodes[b][1]}`, stroke: AI.tone, sw: 7, still: true });
  nodes.forEach(([x, y], i) => {
    s.push({ k: 'rect', x: x - 54, y: y - 24, w: 108, h: 48, rx: 12, fill: i === 2 ? AI.deep : AI.bg, still: true });
  });
  s.push({ k: 'circle', cx: 260, cy: 830, r: 26, fill: INK });
  return { p, shapes: s };
}

const FRONT = { bg: '#6f9a86', tone: '#a8c8b8', deep: '#2b4d40' };

/** 자물쇠. open이면 고리가 한쪽으로 들려 있다 */
function lock(s: Shape[], x: number, y: number, size: number, body: string, shackle: string, open = false) {
  const w = size, h = size * 0.8, r = size * 0.32;
  const sx = x + w / 2;
  s.push({ k: 'path', d: open
    ? `M ${sx - r} ${y} L ${sx - r} ${y - r * 0.9} A ${r} ${r} 0 0 1 ${sx + r} ${y - r * 0.9} L ${sx + r} ${y - r * 1.2}`
    : `M ${sx - r} ${y} L ${sx - r} ${y - r * 0.6} A ${r} ${r} 0 0 1 ${sx + r} ${y - r * 0.6} L ${sx + r} ${y}`,
    stroke: shackle, sw: size * 0.13, still: true });
  s.push({ k: 'rect', x, y, w, h, rx: size * 0.14, fill: body, still: true });
  s.push({ k: 'circle', cx: sx, cy: y + h * 0.45, r: size * 0.09, fill: shackle, still: true });
}

/** 컨테이너 상자: 세로 골이 있는 직사각형 */
function container(s: Shape[], x: number, y: number, w: number, h: number, fill: string, rib: string) {
  s.push({ k: 'rect', x, y, w, h, rx: 10, fill, still: true });
  const n = Math.floor(w / 44);
  for (let i = 1; i < n; i++) s.push({ k: 'rect', x: x + (i * w) / n - 4, y: y + 16, w: 8, h: h - 32, rx: 4, fill: rib, still: true });
}

/** [Next] Mixed Content — https 창 안으로 들어오려는 http 리소스가 막힌다 */
function mixedContent(): Art {
  const p = FRONT;
  const s: Shape[] = [];
  win(s, 180, 200, 720, 600, IVORY, FRONT.tone, FRONT.deep);
  // 주소창과 닫힌 자물쇠 (https)
  s.push({ k: 'rect', x: 220, y: 270, w: 640, h: 56, rx: 28, fill: '#ebe5d8', still: true });
  lock(s, 248, 290, 34, INK, INK);
  s.push({ k: 'rect', x: 310, y: 290, w: 300, h: 16, rx: 8, fill: FRONT.deep, still: true });
  // 내용
  s.push({ k: 'rect', x: 220, y: 360, w: 640, h: 180, rx: 14, fill: FRONT.tone, still: true });
  s.push({ k: 'rect', x: 220, y: 570, w: 300, h: 190, rx: 14, fill: FRONT.tone, still: true });
  // 비어 있는 자리 — 막힌 리소스가 들어갔어야 할 곳
  s.push({ k: 'rect', x: 560, y: 570, w: 300, h: 190, rx: 14, fill: 'none', stroke: FRONT.bg, sw: 6, still: true });
  // 밖의 http 리소스와 열린 자물쇠
  s.push({ k: 'rect', x: 1100, y: 560, w: 300, h: 210, rx: 18, fill: FRONT.deep, still: true });
  lock(s, 1200, 620, 100, FRONT.tone, FRONT.tone, true);
  // 들어오려다 막힌 선
  s.push({ k: 'path', d: 'M 1100 665 L 1010 665', stroke: INK, sw: 12, still: true });
  s.push({ k: 'path', d: 'M 930 665 L 880 665', stroke: INK, sw: 12, still: true });
  s.push({ k: 'circle', cx: 970, cy: 665, r: 40, fill: INK, still: true });
  s.push({ k: 'path', d: 'M 954 649 L 986 681 M 986 649 L 954 681', stroke: IVORY, sw: 9, still: true });
  s.push({ k: 'circle', cx: 1300, cy: 260, r: 70, fill: IVORY });
  return { p, shapes: s };
}

/** [FastAPI] 307 Temporary Redirect — 요청이 문에서 되돌아오고, 끝에 붙는 슬래시 하나 */
function fastapiRedirect(): Art {
  const p = { bg: DATA.tone, tone: DATA.bg, deep: DATA.deep };
  const s: Shape[] = [];
  // 클라이언트
  s.push({ k: 'circle', cx: 280, cy: 500, r: 100, fill: DATA.deep, still: true });
  s.push({ k: 'circle', cx: 280, cy: 500, r: 36, fill: IVORY, still: true });
  // 서버의 문
  s.push({ k: 'rect', x: 940, y: 230, w: 230, h: 540, rx: 20, fill: IVORY, still: true });
  s.push({ k: 'rect', x: 980, y: 280, w: 150, h: 440, rx: 12, fill: DATA.bg, still: true });
  s.push({ k: 'circle', cx: 1100, cy: 520, r: 14, fill: INK, still: true });
  // 첫 요청 → 문 앞에서 꺾여 돌아온다
  s.push({ k: 'path', d: 'M 400 440 L 840 440 C 900 440, 900 560, 840 560 L 430 560', stroke: INK, sw: 12 });
  s.push({ k: 'path', d: 'M 470 525 L 420 560 L 470 595', stroke: INK, sw: 12 });
  // 끝 슬래시: 크게
  s.push({ k: 'path', d: 'M 1330 760 L 1430 240', stroke: INK, sw: 40, still: true });
  s.push({ k: 'circle', cx: 640, cy: 760, r: 40, fill: IVORY });
  s.push({ k: 'circle', cx: 560, cy: 230, r: 22, fill: DATA.deep });
  return { p, shapes: s };
}

/** [React Native] Pytorch로 학습시킨 모델을 앱에 — 라벨 붙인 사진이 폰 속 신경망으로 */
function aiOnApp(): Art {
  const p = ML;
  const s: Shape[] = [];
  // 라벨링한 사진
  s.push({ k: 'rect', x: 170, y: 300, w: 440, h: 330, rx: 18, fill: ML.tone, still: true });
  s.push({ k: 'circle', cx: 510, cy: 380, r: 40, fill: IVORY, still: true });
  s.push({ k: 'path', d: 'M 170 630 L 170 560 L 300 440 L 420 540 L 480 490 L 610 600 L 610 630 Z', fill: ML.deep, still: true });
  s.push({ k: 'rect', x: 250, y: 410, w: 210, h: 170, rx: 6, fill: 'none', stroke: INK, sw: 7, still: true });
  s.push({ k: 'rect', x: 250, y: 380, w: 90, h: 30, rx: 6, fill: INK, still: true });
  // 화살표
  s.push({ k: 'path', d: 'M 660 465 L 820 465', stroke: INK, sw: 12, still: true });
  s.push({ k: 'path', d: 'M 790 430 L 830 465 L 790 500', stroke: INK, sw: 12, still: true });
  // 폰
  s.push({ k: 'rect', x: 900, y: 140, w: 400, h: 720, rx: 56, fill: INK, still: true });
  s.push({ k: 'rect', x: 924, y: 164, w: 352, h: 672, rx: 40, fill: IVORY, still: true });
  s.push({ k: 'rect', x: 1050, y: 184, w: 100, h: 18, rx: 9, fill: INK, still: true });
  // 폰 안의 신경망
  const layers = [[400, 500, 600], [350, 450, 550, 650], [450, 550]];
  const xs = [1010, 1100, 1190];
  layers.forEach((ys, li) => {
    if (li < layers.length - 1)
      for (const y1 of ys) for (const y2 of layers[li + 1]) s.push({ k: 'path', d: `M ${xs[li]} ${y1} L ${xs[li + 1]} ${y2}`, stroke: ML.tone, sw: 4, still: true });
  });
  layers.forEach((ys, li) => ys.forEach((y) => s.push({ k: 'circle', cx: xs[li], cy: y, r: 22, fill: li === 2 ? ML.bg : ML.deep, still: true })));
  s.push({ k: 'rect', x: 970, y: 730, w: 260, h: 50, rx: 25, fill: ML.bg, still: true });
  s.push({ k: 'circle', cx: 1440, cy: 230, r: 50, fill: IVORY });
  return { p, shapes: s };
}

/** [React Native] 에러 없이 실패할 때 — 층 사이 틈으로 조용히 빠지는 실패, 하얀 화면 */
function rnSilent(): Art {
  const p = { bg: FRONT.tone, tone: FRONT.bg, deep: FRONT.deep };
  const s: Shape[] = [];
  // JS / Metro / Gradle·Xcode 층
  const slabs: [number, number, string][] = [[200, 260, IVORY], [250, 440, FRONT.bg], [200, 620, FRONT.deep]];
  for (const [x, y, f] of slabs) {
    s.push({ k: 'rect', x, y, w: 620, h: 120, rx: 20, fill: f, still: true });
    s.push({ k: 'rect', x: x + 40, y: y + 50, w: 180, h: 20, rx: 10, fill: f === IVORY ? INK : IVORY, still: true });
  }
  // 층 사이로 떨어지는 점: 아무 말 없이
  s.push({ k: 'circle', cx: 880, cy: 400, r: 20, fill: INK });
  s.push({ k: 'circle', cx: 900, cy: 520, r: 14, fill: INK });
  s.push({ k: 'circle', cx: 912, cy: 620, r: 9, fill: INK });
  // 빈 화면의 폰
  s.push({ k: 'rect', x: 1060, y: 170, w: 360, h: 660, rx: 52, fill: INK, still: true });
  s.push({ k: 'rect', x: 1082, y: 192, w: 316, h: 616, rx: 36, fill: IVORY, still: true });
  for (const [i, dx] of [-36, 0, 36].entries()) s.push({ k: 'circle', cx: 1240 + dx, cy: 500, r: 10, fill: i === 1 ? FRONT.deep : FRONT.tone });
  return { p, shapes: s };
}

/** 온프레미스 Harbor — 부두에 쌓인 컨테이너, 그 위로 지나가는 네 단계 중 하나가 빈 칸 */
function harbor(): Art {
  const p = INFRA;
  const s: Shape[] = [];
  // 네 단계
  s.push({ k: 'rect', x: 300, y: 216, w: 1000, h: 8, rx: 4, fill: INFRA.tone, still: true });
  [300, 633, 966, 1300].forEach((x, i) => s.push({ k: 'circle', cx: x, cy: 220, r: 30, fill: i === 3 ? INFRA.bg : IVORY, stroke: i === 3 ? IVORY : undefined, sw: i === 3 ? 9 : undefined, still: true }));
  // 컨테이너 더미
  container(s, 380, 520, 360, 120, INFRA.deep, INFRA.bg);
  container(s, 760, 520, 360, 120, IVORY, INFRA.tone);
  container(s, 570, 380, 360, 120, INFRA.tone, IVORY);
  container(s, 950, 380, 260, 120, INK, INFRA.deep);
  // 부두
  s.push({ k: 'rect', x: 300, y: 650, w: 1000, h: 30, rx: 8, fill: INK, still: true });
  // 물
  let d = 'M -120 760';
  for (let x = -120; x <= 1720; x += 40) d += ` L ${x} ${(760 + Math.sin(x / 120) * 18).toFixed(1)}`;
  d += ' L 1720 1020 L -120 1020 Z';
  s.push({ k: 'path', d, fill: INFRA.deep });
  s.push({ k: 'circle', cx: 1420, cy: 380, r: 56, fill: IVORY });
  return { p, shapes: s };
}

/** RTX 4090 2-way 서버 견적 — 케이스 속 얇은 카드 두 장과 견적서 */
function serverBuild(): Art {
  const p = { bg: ML.tone, tone: ML.bg, deep: ML.deep };
  const s: Shape[] = [];
  // 케이스
  s.push({ k: 'rect', x: 220, y: 150, w: 560, h: 720, rx: 30, fill: ML.deep, still: true });
  s.push({ k: 'rect', x: 260, y: 190, w: 480, h: 640, rx: 18, fill: INK, still: true });
  // 메인보드·CPU
  s.push({ k: 'rect', x: 300, y: 230, w: 400, h: 200, rx: 12, fill: ML.bg, still: true });
  s.push({ k: 'rect', x: 450, y: 280, w: 100, h: 100, rx: 10, fill: IVORY, still: true });
  // GPU 두 장
  for (const y of [480, 640]) {
    s.push({ k: 'rect', x: 300, y, w: 400, h: 120, rx: 14, fill: ML.tone, still: true });
    for (const cx of [390, 610]) s.push({ k: 'circle', cx, cy: y + 60, r: 40, fill: ML.deep, still: true });
  }
  // 견적서
  s.push({ k: 'path', d: 'M 900 200 L 1360 200 L 1360 780 L 1320 810 L 1280 780 L 1240 810 L 1200 780 L 1160 810 L 1120 780 L 1080 810 L 1040 780 L 1000 810 L 960 780 L 900 810 Z', fill: IVORY, still: true });
  for (let i = 0; i < 7; i++) {
    s.push({ k: 'rect', x: 950, y: 260 + i * 62, w: 200 - (i % 3) * 30, h: 16, rx: 8, fill: INK, still: true });
    s.push({ k: 'rect', x: 1230, y: 260 + i * 62, w: 80, h: 16, rx: 8, fill: ML.bg, still: true });
  }
  s.push({ k: 'rect', x: 950, y: 700, w: 360, h: 10, rx: 5, fill: INK, still: true });
  s.push({ k: 'circle', cx: 1440, cy: 880, r: 36, fill: ML.deep });
  return { p, shapes: s };
}

/** clone 시 Repository not found — 남아 있던 옛 열쇠로 연 저장소는 비어 보인다 */
function gitCloneError(): Art {
  const p = { bg: INFRA.tone, tone: INFRA.bg, deep: INFRA.deep };
  const s: Shape[] = [];
  // 원격 저장소: 있는데 비어 보인다 — 점선 테두리
  s.push({ k: 'rect', x: 1000, y: 220, w: 420, h: 520, rx: 26, fill: INFRA.bg, still: true });
  for (let i = 0; i < 9; i++) s.push({ k: 'rect', x: 1050 + (i % 3) * 112, y: 290 + Math.floor(i / 3) * 140, w: 96, h: 110, rx: 12, fill: 'none', stroke: INFRA.tone, sw: 6, still: true });
  // 로컬 폴더
  s.push({ k: 'path', d: 'M 170 360 L 330 360 L 370 400 L 560 400 L 560 680 L 170 680 Z', fill: INFRA.deep, still: true });
  s.push({ k: 'rect', x: 170, y: 430, w: 390, h: 250, rx: 12, fill: INFRA.bg, still: true });
  // clone 화살표 (저장소 → 로컬)
  s.push({ k: 'path', d: 'M 960 560 L 620 560', stroke: INK, sw: 12, still: true });
  s.push({ k: 'path', d: 'M 660 524 L 620 560 L 660 596', stroke: INK, sw: 12, still: true });
  // 캐시에 남은 옛 열쇠
  s.push({ k: 'circle', cx: 700, cy: 330, r: 52, stroke: IVORY, sw: 18 });
  s.push({ k: 'rect', x: 750, y: 321, w: 190, h: 18, rx: 9, fill: IVORY, still: true });
  s.push({ k: 'rect', x: 900, y: 339, w: 18, h: 40, rx: 4, fill: IVORY, still: true });
  s.push({ k: 'rect', x: 860, y: 339, w: 18, h: 28, rx: 4, fill: IVORY, still: true });
  s.push({ k: 'path', d: 'M 640 250 L 940 410', stroke: INK, sw: 12, still: true });
  s.push({ k: 'circle', cx: 300, cy: 200, r: 40, fill: IVORY });
  return { p, shapes: s };
}

/** Airflow docker compose의 gcc permission denied — 컨테이너 안의 톱니가 자물쇠에 막혀 있다 */
function airflowGcc(): Art {
  const p = { bg: PAPER, tone: INFRA.tone, deep: INFRA.deep };
  const s: Shape[] = [];
  container(s, 220, 250, 860, 500, INFRA.bg, INFRA.tone);
  // 톱니
  const gx = 650, gy = 500;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    s.push({ k: 'circle', cx: gx + Math.cos(a) * 150, cy: gy + Math.sin(a) * 150, r: 40, fill: INFRA.deep, still: true });
  }
  s.push({ k: 'circle', cx: gx, cy: gy, r: 160, fill: INFRA.deep, still: true });
  s.push({ k: 'circle', cx: gx, cy: gy, r: 60, fill: INFRA.bg, still: true });
  // 앞을 막은 자물쇠
  lock(s, 1050, 520, 260, INK, INK);
  s.push({ k: 'rect', x: 1155, y: 650, w: 50, h: 80, rx: 10, fill: INFRA.bg, still: true });
  s.push({ k: 'circle', cx: 1380, cy: 220, r: 52, fill: INFRA.tone });
  s.push({ k: 'circle', cx: 240, cy: 850, r: 24, fill: INK });
  return { p, shapes: s };
}

/** RTX 4090 2-way 서버 벤치마크 — 한 장 대 두 장의 막대, 옆에서 퍼지는 소음 */
function serverBenchmark(): Art {
  const p = ML;
  const s: Shape[] = [];
  const base = 800;
  s.push({ k: 'rect', x: 160, y: base, w: 900, h: 10, rx: 5, fill: INK, still: true });
  const pairs = [[220, 340], [180, 330], [260, 470], [300, 560]];
  pairs.forEach(([a, b], i) => {
    const x = 220 + i * 210;
    s.push({ k: 'rect', x, y: base - a, w: 70, h: a, rx: 12, fill: ML.tone, still: true });
    s.push({ k: 'rect', x: x + 80, y: base - b, w: 70, h: b, rx: 12, fill: ML.deep, still: true });
  });
  // 소음: 원과 퍼지는 호
  const cx = 1220, cy = 420;
  s.push({ k: 'circle', cx, cy, r: 60, fill: INK, still: true });
  for (const r of [120, 190, 260]) s.push({ k: 'path', d: `M ${cx + r * 0.6} ${cy - r * 0.8} A ${r} ${r} 0 0 1 ${cx + r * 0.6} ${cy + r * 0.8}`, stroke: IVORY, sw: 12 });
  s.push({ k: 'circle', cx: 1380, cy: 820, r: 40, fill: IVORY });
  return { p, shapes: s };
}

/** Kraken ELITE RGB와 liquidctl — 화면 달린 펌프 헤드, 라디에이터, 터미널 한 줄 */
function liquidctl(): Art {
  const p = { bg: ML.deep, tone: ML.bg, deep: ML.tone };
  const s: Shape[] = [];
  // 라디에이터
  s.push({ k: 'rect', x: 1000, y: 180, w: 360, h: 640, rx: 22, fill: ML.bg, still: true });
  for (let i = 0; i < 9; i++) s.push({ k: 'rect', x: 1030, y: 220 + i * 66, w: 300, h: 10, rx: 5, fill: ML.deep, still: true });
  // 호스
  s.push({ k: 'path', d: 'M 640 400 C 800 400, 820 300, 1000 300', stroke: INK, sw: 30, still: true });
  s.push({ k: 'path', d: 'M 640 600 C 800 600, 820 700, 1000 700', stroke: INK, sw: 30, still: true });
  // 펌프 헤드와 화면
  s.push({ k: 'circle', cx: 470, cy: 500, r: 230, fill: INK, still: true });
  s.push({ k: 'circle', cx: 470, cy: 500, r: 190, fill: ML.tone, still: true });
  s.push({ k: 'circle', cx: 530, cy: 430, r: 46, fill: IVORY });
  s.push({ k: 'path', d: 'M 322 640 L 322 590 Q 400 490 475 565 Q 545 505 618 590 L 618 640 Z', fill: ML.deep, still: true });
  // 산의 모서리가 화면 밖으로 나가지 않게 테를 한 번 더 덮는다
  s.push({ k: 'circle', cx: 470, cy: 500, r: 210, stroke: INK, sw: 40, still: true });
  // 터미널 한 줄
  s.push({ k: 'rect', x: 230, y: 790, w: 480, h: 70, rx: 14, fill: INK, still: true });
  s.push({ k: 'path', d: 'M 262 808 L 286 825 L 262 842', stroke: ML.tone, sw: 7, still: true });
  s.push({ k: 'rect', x: 306, y: 818, w: 220, h: 14, rx: 7, fill: IVORY, still: true });
  s.push({ k: 'rect', x: 540, y: 812, w: 16, h: 26, rx: 3, fill: ML.tone });
  return { p, shapes: s };
}

/** 서버 한 대: 슬롯 줄과 불빛 */
function serverBox(s: Shape[], x: number, y: number, w: number, h: number, fill: string, line: string, led: string) {
  s.push({ k: 'rect', x, y, w, h, rx: 16, fill, still: true });
  const rows = Math.max(2, Math.floor(h / 60));
  for (let i = 0; i < rows; i++) {
    const ry = y + 22 + i * ((h - 30) / rows);
    s.push({ k: 'rect', x: x + 26, y: ry, w: w * 0.5, h: 12, rx: 6, fill: line, still: true });
    s.push({ k: 'circle', cx: x + w - 34, cy: ry + 6, r: 9, fill: led, still: true });
  }
}

/** PyQt5가 설치되지 않는 M1 맥북 — 멈춘 진행 막대와 옆의 칩 */
function pyqtM1(): Art {
  const p = DATA;
  const s: Shape[] = [];
  // 노트북
  s.push({ k: 'rect', x: 280, y: 200, w: 760, h: 480, rx: 24, fill: INK, still: true });
  s.push({ k: 'rect', x: 310, y: 230, w: 700, h: 420, rx: 12, fill: DATA.deep, still: true });
  s.push({ k: 'path', d: 'M 200 700 L 1120 700 L 1080 760 L 240 760 Z', fill: IVORY, still: true });
  s.push({ k: 'rect', x: 590, y: 700, w: 140, h: 14, rx: 7, fill: DATA.tone, still: true });
  // 화면: 멈춘 진행 막대
  s.push({ k: 'rect', x: 380, y: 330, w: 360, h: 22, rx: 11, fill: DATA.tone, still: true });
  s.push({ k: 'rect', x: 380, y: 400, w: 560, h: 36, rx: 18, fill: DATA.bg, still: true });
  s.push({ k: 'rect', x: 380, y: 400, w: 210, h: 36, rx: 18, fill: IVORY, still: true });
  for (const [i, dx] of [0, 40, 80].entries()) s.push({ k: 'circle', cx: 400 + dx, cy: 520, r: 11, fill: i === 0 ? IVORY : DATA.bg });
  // 칩
  const cx = 1290, cy = 420;
  for (let i = 0; i < 4; i++) {
    const o = -66 + i * 44;
    s.push({ k: 'rect', x: cx + o - 7, y: cy - 150, w: 14, h: 300, rx: 5, fill: DATA.deep, still: true });
    s.push({ k: 'rect', x: cx - 150, y: cy + o - 7, w: 300, h: 14, rx: 5, fill: DATA.deep, still: true });
  }
  s.push({ k: 'rect', x: cx - 115, y: cy - 115, w: 230, h: 230, rx: 34, fill: INK, still: true });
  s.push({ k: 'rect', x: cx - 60, y: cy - 60, w: 120, h: 120, rx: 20, fill: DATA.tone, still: true });
  s.push({ k: 'circle', cx: 1400, cy: 820, r: 34, fill: IVORY });
  return { p, shapes: s };
}

/** 워커 노드를 추가해 서버 증설 — 마스터 아래 워커 셋, 들어오는 새 워커 하나 */
function addWorkerNode(): Art {
  const p = INFRA;
  const s: Shape[] = [];
  const workers = [300, 640, 980];
  for (const x of [...workers, 1320]) s.push({ k: 'path', d: `M 800 340 C 800 440, ${x + 70} 420, ${x + 70} 540`, stroke: x === 1320 ? INFRA.tone : INFRA.deep, sw: 8, still: true });
  serverBox(s, 640, 160, 320, 190, IVORY, INFRA.tone, INFRA.bg);
  workers.forEach((x) => serverBox(s, x, 540, 140, 250, INFRA.deep, INFRA.bg, INFRA.tone));
  // 새 워커: 빈 테두리와 더하기
  s.push({ k: 'rect', x: 1250, y: 540, w: 140, h: 250, rx: 16, fill: 'none', stroke: IVORY, sw: 8 });
  s.push({ k: 'path', d: 'M 1320 620 L 1320 710 M 1275 665 L 1365 665', stroke: IVORY, sw: 14 });
  s.push({ k: 'circle', cx: 220, cy: 230, r: 50, fill: INFRA.tone });
  return { p, shapes: s };
}

/** 따옴표 한 짝 (“ 또는 ”) */
function quote(s: Shape[], x: number, y: number, size: number, fill: string, close: boolean) {
  for (const dx of [0, size * 1.1]) {
    const cx = x + dx;
    s.push({ k: 'circle', cx, cy: y, r: size * 0.42, fill, still: true });
    s.push({ k: 'path', d: close
      ? `M ${cx + size * 0.4} ${y} Q ${cx + size * 0.4} ${y + size * 0.9} ${cx - size * 0.3} ${y + size}`
      : `M ${cx - size * 0.4} ${y} Q ${cx - size * 0.4} ${y - size * 0.9} ${cx + size * 0.3} ${y - size}`,
      stroke: fill, sw: size * 0.3, still: true });
  }
}

/** [React Native] TextInput의 String을 Number로 — 따옴표에 싸인 글자가 따옴표 없는 덩어리가 된다 */
function textinputNumber(): Art {
  const p = { bg: FRONT.tone, tone: FRONT.bg, deep: FRONT.deep };
  const s: Shape[] = [];
  // 입력칸
  s.push({ k: 'rect', x: 150, y: 400, w: 640, h: 200, rx: 100, fill: IVORY, stroke: INK, sw: 7, still: true });
  quote(s, 250, 470, 50, FRONT.bg, false);
  for (let i = 0; i < 3; i++) s.push({ k: 'rect', x: 370 + i * 80, y: 450, w: 56, h: 100, rx: 12, fill: INK, still: true });
  quote(s, 620, 530, 50, FRONT.bg, true);
  s.push({ k: 'rect', x: 730, y: 450, w: 8, h: 100, rx: 4, fill: FRONT.bg });
  // 화살표
  s.push({ k: 'path', d: 'M 850 500 L 1010 500', stroke: INK, sw: 12, still: true });
  s.push({ k: 'path', d: 'M 975 462 L 1015 500 L 975 538', stroke: INK, sw: 12, still: true });
  // 숫자: 따옴표 없는 하나의 덩어리
  s.push({ k: 'rect', x: 1080, y: 360, w: 300, h: 280, rx: 32, fill: FRONT.deep, still: true });
  for (let i = 0; i < 3; i++) s.push({ k: 'rect', x: 1130 + i * 72, y: 450, w: 56, h: 100, rx: 12, fill: IVORY, still: true });
  s.push({ k: 'circle', cx: 1380, cy: 200, r: 52, fill: IVORY });
  s.push({ k: 'circle', cx: 240, cy: 800, r: 26, fill: FRONT.deep });
  return { p, shapes: s };
}

/** 휴대폰 틀 */
function phone(s: Shape[], x: number, y: number, w: number, h: number, frame: string, screen: string) {
  s.push({ k: 'rect', x, y, w, h, rx: w * 0.14, fill: frame, still: true });
  s.push({ k: 'rect', x: x + 16, y: y + 16, w: w - 32, h: h - 32, rx: w * 0.1, fill: screen, still: true });
}

/** [React Native] 로그인 상태에 따른 네비게이션 분기 — 한 입구가 갈래에서 로그인 화면과 메인 화면으로 */
function authBranch(): Art {
  const p = { bg: PAPER, tone: FRONT.tone, deep: FRONT.deep };
  const s: Shape[] = [];
  // 갈래
  s.push({ k: 'path', d: 'M 160 500 L 520 500', stroke: INK, sw: 12, still: true });
  s.push({ k: 'path', d: 'M 600 500 C 760 500, 760 300, 940 300', stroke: INK, sw: 12, still: true });
  s.push({ k: 'path', d: 'M 600 500 C 760 500, 760 700, 940 700', stroke: INK, sw: 12, still: true });
  s.push({ k: 'circle', cx: 160, cy: 500, r: 28, fill: INK, still: true });
  // 분기점: 마름모
  s.push({ k: 'path', d: 'M 560 430 L 630 500 L 560 570 L 490 500 Z', fill: FRONT.bg, stroke: INK, sw: 7, still: true });
  // 로그인 화면
  phone(s, 960, 140, 200, 340, INK, IVORY);
  s.push({ k: 'circle', cx: 1060, cy: 230, r: 30, fill: FRONT.tone, still: true });
  for (const y of [290, 340]) s.push({ k: 'rect', x: 1000, y, w: 120, h: 30, rx: 8, fill: 'none', stroke: FRONT.bg, sw: 5, still: true });
  s.push({ k: 'rect', x: 1000, y: 400, w: 120, h: 34, rx: 17, fill: FRONT.deep, still: true });
  // 메인 화면: 내용과 탭 바
  phone(s, 1210, 530, 200, 340, INK, IVORY);
  s.push({ k: 'rect', x: 1246, y: 580, w: 128, h: 90, rx: 10, fill: FRONT.tone, still: true });
  s.push({ k: 'rect', x: 1246, y: 690, w: 128, h: 20, rx: 10, fill: FRONT.bg, still: true });
  for (let i = 0; i < 3; i++) s.push({ k: 'circle', cx: 1265 + i * 45, cy: 815, r: 12, fill: i === 0 ? FRONT.deep : FRONT.tone, still: true });
  // 메인으로 가는 줄을 메인 화면까지 잇는다
  s.push({ k: 'path', d: 'M 940 700 L 1190 700', stroke: INK, sw: 12, still: true });
  s.push({ k: 'circle', cx: 1360, cy: 260, r: 40, fill: FRONT.bg });
  return { p, shapes: s };
}

/** [React Native] 모서리가 둥근 삼각형 — 설계도 위의 둥근 삼각형과 모서리 원 */
function roundedTriangle(): Art {
  const p = { bg: FRONT.deep, tone: FRONT.bg, deep: FRONT.tone };
  const s: Shape[] = [];
  // 모눈
  for (let x = 160; x <= 1440; x += 80) s.push({ k: 'rect', x: x - 1, y: 120, w: 2, h: 760, rx: 1, fill: FRONT.bg, still: true });
  for (let y = 120; y <= 880; y += 80) s.push({ k: 'rect', x: 160, y: y - 1, w: 1280, h: 2, rx: 1, fill: FRONT.bg, still: true });
  // 꼭짓점: 위(800,200), 왼쪽 아래(440,800), 오른쪽 아래(1160,800). 모서리마다 r=70으로 둥글린다
  const A = [800, 200], B = [1160, 800], C = [440, 800];
  const cut = (P: number[], Q: number[], t: number) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
  const t = 0.16;
  const a1 = cut(A, B, t), b0 = cut(B, A, t), b1 = cut(B, C, t), c0 = cut(C, B, t), c1 = cut(C, A, t), a0 = cut(A, C, t);
  const f = (q: number[]) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`;
  s.push({ k: 'path', d: `M ${f(a1)} L ${f(b0)} Q ${f(B)} ${f(b1)} L ${f(c0)} Q ${f(C)} ${f(c1)} L ${f(a0)} Q ${f(A)} ${f(a1)} Z`, fill: IVORY, still: true });
  // 원래의 뾰족한 삼각형 윤곽(설계선)
  s.push({ k: 'path', d: `M ${f(A)} L ${f(B)} L ${f(C)} Z`, stroke: FRONT.tone, sw: 5, still: true });
  // 모서리 원
  for (const q of [A, B, C]) s.push({ k: 'circle', cx: q[0], cy: q[1], r: 18, fill: FRONT.tone, still: true });
  s.push({ k: 'circle', cx: 1300, cy: 260, r: 70, fill: 'none', stroke: IVORY, sw: 8 });
  s.push({ k: 'circle', cx: 1300, cy: 260, r: 10, fill: IVORY });
  return { p, shapes: s };
}

/** 중괄호 한 짝 */
function brace(x: number, y: number, h: number, w: number, right: boolean): string {
  const d = right ? -1 : 1, m = y + h / 2;
  const X = (v: number) => (x - d * v).toFixed(1);
  return `M ${X(-w)} ${y} C ${X(0)} ${y}, ${X(0)} ${y + 20}, ${X(0)} ${y + 60} L ${X(0)} ${m - 60} C ${X(0)} ${m - 20}, ${X(w * 0.6)} ${m}, ${X(w)} ${m} C ${X(w * 0.6)} ${m}, ${X(0)} ${m + 20}, ${X(0)} ${m + 60} L ${X(0)} ${y + h - 60} C ${X(0)} ${y + h - 20}, ${X(0)} ${y + h}, ${X(-w)} ${y + h}`;
}

/** JSX 중괄호의 다섯 가지 함정 — 큰 중괄호 한 쌍, 그 사이의 표현식들, 밖으로 새는 0 하나 */
function jsxBraces(): Art {
  const p = FRONT;
  const s: Shape[] = [];
  s.push({ k: 'path', d: brace(420, 170, 620, 90, false), stroke: INK, sw: 26, still: true });
  s.push({ k: 'path', d: brace(1180, 170, 620, 90, true), stroke: INK, sw: 26, still: true });
  // 안의 표현식: 다섯 줄
  const rows: [number, number, string][] = [[520, 260, IVORY], [560, 340, FRONT.tone], [520, 220, FRONT.deep], [560, 300, IVORY], [520, 180, FRONT.tone]];
  rows.forEach(([x, w, f], i) => s.push({ k: 'rect', x, y: 260 + i * 100, w, h: 52, rx: 26, fill: f, still: true }));
  // 새어 나온 0
  s.push({ k: 'circle', cx: 1330, cy: 760, r: 52, stroke: IVORY, sw: 18 });
  s.push({ k: 'circle', cx: 1250, cy: 650, r: 10, fill: IVORY });
  s.push({ k: 'circle', cx: 1290, cy: 700, r: 6, fill: IVORY });
  s.push({ k: 'circle', cx: 220, cy: 220, r: 44, fill: FRONT.deep });
  return { p, shapes: s };
}

/** [React Native] 컴포넌트를 쌓아 올릴 때 — 비스듬히 겹친 화면 세 장, 맨 위를 덮는 레이어 */
function overlappingLayers(): Art {
  const p = { bg: FRONT.tone, tone: FRONT.bg, deep: FRONT.deep };
  const s: Shape[] = [];
  const layers: [number, number, string][] = [[360, 300, FRONT.deep], [540, 230, FRONT.bg], [720, 160, IVORY]];
  layers.forEach(([x, y, f], i) => {
    s.push({ k: 'rect', x, y, w: 520, h: 560, rx: 30, fill: f, stroke: i === 2 ? INK : undefined, sw: i === 2 ? 7 : undefined, still: true });
    s.push({ k: 'rect', x: x + 40, y: y + 50, w: 240, h: 24, rx: 12, fill: i === 2 ? INK : IVORY, still: true });
  });
  // 맨 위 레이어의 모달
  s.push({ k: 'rect', x: 800, y: 420, w: 360, h: 220, rx: 22, fill: FRONT.deep, still: true });
  s.push({ k: 'rect', x: 840, y: 470, w: 200, h: 20, rx: 10, fill: IVORY, still: true });
  s.push({ k: 'rect', x: 840, y: 570, w: 120, h: 40, rx: 20, fill: FRONT.bg, still: true });
  // z축 화살표
  s.push({ k: 'path', d: 'M 260 780 L 260 330', stroke: INK, sw: 12, still: true });
  s.push({ k: 'path', d: 'M 222 370 L 260 328 L 298 370', stroke: INK, sw: 12, still: true });
  s.push({ k: 'circle', cx: 1420, cy: 820, r: 36, fill: FRONT.deep });
  return { p, shapes: s };
}

/** 6443 connection refused — 꽂히지 못한 플러그와 소켓 사이의 틈 */
function k8sRefused(): Art {
  const p = { bg: INFRA.deep, tone: INFRA.bg, deep: INFRA.tone };
  const s: Shape[] = [];
  // 케이블과 플러그
  s.push({ k: 'path', d: 'M 120 760 C 320 760, 300 500, 520 500', stroke: INFRA.tone, sw: 34, still: true });
  s.push({ k: 'rect', x: 500, y: 410, w: 200, h: 180, rx: 24, fill: IVORY, still: true });
  for (const y of [445, 525]) s.push({ k: 'rect', x: 700, y, w: 90, h: 30, rx: 8, fill: INFRA.tone, still: true });
  // 소켓 (control plane)
  s.push({ k: 'rect', x: 1000, y: 260, w: 400, h: 480, rx: 34, fill: INFRA.bg, still: true });
  s.push({ k: 'rect', x: 1060, y: 390, w: 220, h: 220, rx: 26, fill: INK, still: true });
  for (const y of [445, 525]) s.push({ k: 'rect', x: 1100, y, w: 90, h: 30, rx: 8, fill: INFRA.deep, still: true });
  s.push({ k: 'circle', cx: 1340, cy: 320, r: 14, fill: INFRA.tone, still: true });
  // 튕겨 나오는 표시
  for (const [y, dy] of [[400, -50], [500, 0], [600, 50]]) s.push({ k: 'path', d: `M 850 ${y} L 930 ${y + dy}`, stroke: IVORY, sw: 10 });
  s.push({ k: 'circle', cx: 300, cy: 230, r: 50, fill: INFRA.bg });
  return { p, shapes: s };
}

/** Warp + Powerlevel10k + lsd — 화살촉 모양 프롬프트와 아이콘 붙은 파일 목록 */
function warpTerminal(): Art {
  const p = { bg: PAPER, tone: INFRA.tone, deep: INFRA.deep };
  const s: Shape[] = [];
  win(s, 220, 160, 1160, 680, INFRA.deep, INK, INFRA.bg);
  // 프롬프트 세그먼트
  const segs: [number, number, string][] = [[280, 220, IVORY], [500, 200, INFRA.tone], [700, 180, INFRA.bg]];
  segs.forEach(([x, w, f], i) => {
    const y = 250, h = 70;
    const start = i === 0 ? `M ${x} ${y} ` : `M ${x - 10} ${y} L ${x + 25} ${y + h / 2} L ${x - 10} ${y + h} `;
    s.push({ k: 'path', d: i === 0
      ? `M ${x} ${y + 14} Q ${x} ${y} ${x + 14} ${y} L ${x + w} ${y} L ${x + w + 35} ${y + h / 2} L ${x + w} ${y + h} L ${x + 14} ${y + h} Q ${x} ${y + h} ${x} ${y + h - 14} Z`
      : `${start.replace(/^M (\S+) (\S+) L (\S+) (\S+) L (\S+) (\S+) $/, `M $1 $2 L ${x + w} ${y} L ${x + w + 35} ${y + h / 2} L ${x + w} ${y + h} L $5 $6 L $3 $4 Z`)}`,
      fill: f, still: true });
  });
  s.push({ k: 'rect', x: 960, y: 270, w: 20, h: 34, rx: 4, fill: IVORY });
  // lsd 목록: 아이콘 + 이름
  const cols = [IVORY, INFRA.tone, INFRA.bg, IVORY, INFRA.tone, INFRA.bg];
  for (let i = 0; i < 6; i++) {
    const cx = 290 + (i % 2) * 520, cy = 410 + Math.floor(i / 2) * 120;
    s.push({ k: 'rect', x: cx, y: cy, w: 56, h: 56, rx: 12, fill: cols[i], still: true });
    s.push({ k: 'rect', x: cx + 86, y: cy + 20, w: 200 + ((i * 37) % 120), h: 18, rx: 9, fill: INFRA.bg, still: true });
  }
  s.push({ k: 'circle', cx: 1440, cy: 150, r: 40, fill: INFRA.bg });
  return { p, shapes: s };
}

/** Mac에서 시리얼 통신 — 9핀 커넥터, 어댑터를 거친 USB, 위로 지나가는 네모 파형 */
function serialPort(): Art {
  const p = ML;
  const s: Shape[] = [];
  // 네모 파형
  let d = 'M 160 230';
  const bits = [1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0];
  let x = 160, y = 230;
  for (const b of bits) {
    const ny = b ? 180 : 280;
    if (ny !== y) { d += ` L ${x} ${ny}`; y = ny; }
    x += 116; d += ` L ${x} ${y}`;
  }
  s.push({ k: 'path', d, stroke: INK, sw: 10 });
  // DB9 커넥터
  s.push({ k: 'path', d: 'M 200 430 L 700 430 Q 730 430 720 460 L 660 680 Q 652 700 630 700 L 270 700 Q 248 700 240 680 L 180 460 Q 170 430 200 430 Z', fill: ML.deep, still: true });
  for (let i = 0; i < 5; i++) s.push({ k: 'circle', cx: 290 + i * 80, cy: 520, r: 22, fill: ML.tone, still: true });
  for (let i = 0; i < 4; i++) s.push({ k: 'circle', cx: 330 + i * 80, cy: 610, r: 22, fill: ML.tone, still: true });
  // 케이블 → USB 어댑터
  s.push({ k: 'path', d: 'M 720 560 C 900 560, 900 700, 1060 700', stroke: INK, sw: 26, still: true });
  s.push({ k: 'rect', x: 1050, y: 640, w: 220, h: 120, rx: 22, fill: IVORY, still: true });
  s.push({ k: 'rect', x: 1270, y: 665, w: 110, h: 70, rx: 8, fill: ML.tone, still: true });
  s.push({ k: 'rect', x: 1300, y: 685, w: 40, h: 14, rx: 3, fill: ML.deep, still: true });
  s.push({ k: 'circle', cx: 1380, cy: 420, r: 56, fill: IVORY });
  return { p, shapes: s };
}

/** Top1 · Top5 Accuracy — 확률 순으로 늘어선 다섯 예측, 맨 위 하나와 다섯을 묶는 테, 정답 표시 */
function topkAccuracy(): Art {
  const p = ML;
  const s: Shape[] = [];
  const lens = [760, 560, 420, 300, 200, 130, 80];
  lens.forEach((w, i) => {
    const y = 190 + i * 92;
    s.push({ k: 'rect', x: 320, y, w, h: 60, rx: 30, fill: i === 0 ? IVORY : i < 5 ? ML.deep : ML.tone, still: true });
  });
  // Top5 테
  s.push({ k: 'rect', x: 290, y: 166, w: 820, h: 5 * 92 + 10, rx: 40, stroke: INK, sw: 7, still: true });
  // 정답: 세 번째 예측
  s.push({ k: 'circle', cx: 220, cy: 190 + 2 * 92 + 30, r: 34, fill: INK, still: true });
  s.push({ k: 'path', d: `M 202 ${404} L 216 ${418} L 240 ${392}`, stroke: IVORY, sw: 8, still: true });
  s.push({ k: 'circle', cx: 1340, cy: 300, r: 90, fill: ML.tone });
  s.push({ k: 'circle', cx: 1400, cy: 760, r: 30, fill: INK });
  return { p, shapes: s };
}

/** CAM — 겹친 특징 맵이 사진 위의 열 지도로 */
function camHeatmap(): Art {
  const p = { bg: ML.tone, tone: ML.bg, deep: ML.deep };
  const s: Shape[] = [];
  // 특징 맵 묶음
  for (let i = 0; i < 5; i++) s.push({ k: 'rect', x: 180 + i * 34, y: 260 + i * 34, w: 300, h: 300, rx: 18, fill: i === 4 ? IVORY : i % 2 ? ML.bg : ML.deep, still: true });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) s.push({ k: 'rect', x: 340 + c * 66, y: 420 + r * 66, w: 50, h: 50, rx: 8, fill: (r + c) % 3 ? ML.tone : ML.bg, still: true });
  // 가중합 화살표
  s.push({ k: 'path', d: 'M 700 530 L 830 530', stroke: INK, sw: 12, still: true });
  s.push({ k: 'path', d: 'M 800 495 L 838 530 L 800 565', stroke: INK, sw: 12, still: true });
  // 사진과 열 지도
  s.push({ k: 'rect', x: 900, y: 220, w: 520, h: 560, rx: 24, fill: IVORY, still: true });
  s.push({ k: 'path', d: 'M 900 780 L 900 660 L 1040 540 L 1160 640 L 1260 560 L 1420 700 L 1420 780 Z', fill: ML.tone, still: true });
  for (const [r, f] of [[200, ML.tone], [150, ML.bg], [95, '#cc785c'], [45, '#6e3522']] as const)
    s.push({ k: 'circle', cx: 1180, cy: 470, r, fill: f, still: true });
  s.push({ k: 'rect', x: 900, y: 220, w: 520, h: 560, rx: 24, stroke: INK, sw: 7, still: true });
  s.push({ k: 'circle', cx: 260, cy: 180, r: 30, fill: INK });
  return { p, shapes: s };
}

/** Tensor를 mutable하게 복사 — 같은 텐서를 가리키던 두 이름이, 복사 뒤에는 따로 바뀐다 */
function tensorCopy(): Art {
  const p = { bg: ML.deep, tone: ML.bg, deep: ML.tone };
  const s: Shape[] = [];
  const grid = (x: number, y: number, hi: number, hiFill: string) => {
    s.push({ k: 'rect', x: x - 24, y: y - 24, w: 3 * 110 + 28, h: 3 * 110 + 28, rx: 26, fill: ML.bg, still: true });
    for (let i = 0; i < 9; i++) s.push({ k: 'rect', x: x + (i % 3) * 110, y: y + Math.floor(i / 3) * 110, w: 90, h: 90, rx: 14, fill: i === hi ? hiFill : ML.tone, still: true });
  };
  grid(260, 330, -1, IVORY);
  grid(1000, 330, 4, IVORY);
  // 이름표
  for (const [x, f] of [[300, IVORY], [1040, INK]] as const) {
    s.push({ k: 'rect', x, y: 170, w: 200, h: 64, rx: 32, fill: f });
  }
  s.push({ k: 'path', d: 'M 400 234 L 400 300', stroke: IVORY, sw: 8, still: true });
  s.push({ k: 'path', d: 'M 1140 234 L 1140 300', stroke: INK, sw: 8, still: true });
  // clone 화살표
  s.push({ k: 'path', d: 'M 650 495 L 940 495', stroke: IVORY, sw: 12, still: true });
  s.push({ k: 'path', d: 'M 905 458 L 945 495 L 905 532', stroke: IVORY, sw: 12, still: true });
  s.push({ k: 'circle', cx: 1420, cy: 820, r: 40, fill: ML.bg });
  return { p, shapes: s };
}

/** iOS 앱 심사 상태를 메신저로 — 앱 아이콘의 상태 배지가 채팅 말풍선으로 */
function iosReviewBot(): Art {
  const p = { bg: INFRA.tone, tone: INFRA.bg, deep: INFRA.deep };
  const s: Shape[] = [];
  // 앱 아이콘
  s.push({ k: 'rect', x: 220, y: 330, w: 340, h: 340, rx: 80, fill: INFRA.deep, still: true });
  s.push({ k: 'circle', cx: 390, cy: 500, r: 90, fill: INFRA.bg, still: true });
  s.push({ k: 'path', d: 'M 390 440 L 390 500 L 440 530', stroke: IVORY, sw: 16, still: true });
  s.push({ k: 'circle', cx: 545, cy: 345, r: 50, fill: INK, still: true });
  s.push({ k: 'path', d: 'M 522 345 L 540 363 L 570 330', stroke: IVORY, sw: 10, still: true });
  // 봇이 보내는 선
  s.push({ k: 'path', d: 'M 620 500 C 720 500, 720 380, 840 380', stroke: INK, sw: 10, still: true });
  // 채팅 창
  s.push({ k: 'rect', x: 860, y: 170, w: 560, h: 660, rx: 30, fill: IVORY, still: true });
  const msgs: [number, number, string][] = [[250, 360, INFRA.tone], [370, 300, INFRA.tone], [490, 420, INFRA.bg], [610, 260, INFRA.deep]];
  for (const [y, w, f] of msgs) {
    s.push({ k: 'circle', cx: 920, cy: y + 30, r: 26, fill: f === INFRA.deep ? INK : INFRA.bg, still: true });
    s.push({ k: 'rect', x: 965, y, w, h: 80, rx: 22, fill: f, still: true });
  }
  s.push({ k: 'circle', cx: 300, cy: 200, r: 36, fill: IVORY });
  return { p, shapes: s };
}

/** 터치 기기에는 hover가 없다 — 머무를 수 있는 커서, 닿는 순간 누르는 손가락, 남아 버린 회색 사각형 */
function touchNoHover(): Art {
  const p = FRONT;
  const s: Shape[] = [];
  // 왼쪽: 커서와 그 주위의 hover 테
  s.push({ k: 'circle', cx: 470, cy: 470, r: 210, fill: FRONT.tone, still: true });
  s.push({ k: 'path', d: 'M 430 330 L 430 600 L 490 545 L 535 640 L 580 620 L 535 525 L 615 520 Z', fill: IVORY, stroke: INK, sw: 9, still: true });
  // 오른쪽: 손끝 자국과 퍼지는 고리
  const cx = 1120, cy = 480;
  s.push({ k: 'rect', x: cx - 170, y: cy - 120, w: 340, h: 240, rx: 18, fill: '#8aa99a', still: true });
  for (const [r, sw] of [[200, 6], [140, 8]] as const) s.push({ k: 'circle', cx, cy, r, stroke: IVORY, sw });
  s.push({ k: 'circle', cx, cy, r: 70, fill: IVORY, still: true });
  s.push({ k: 'circle', cx, cy, r: 30, fill: FRONT.deep, still: true });
  s.push({ k: 'circle', cx: 800, cy: 820, r: 26, fill: INK });
  s.push({ k: 'circle', cx: 1420, cy: 170, r: 40, fill: FRONT.deep });
  return { p, shapes: s };
}

/** Buy me a coffee 버튼 — 커피잔이 든 알약 버튼과 그 위의 커서 */
function coffeeButton(): Art {
  const p = { bg: FRONT.tone, tone: FRONT.bg, deep: FRONT.deep };
  const s: Shape[] = [];
  // 버튼 그림자와 몸체
  s.push({ k: 'rect', x: 330, y: 400, w: 940, h: 240, rx: 120, fill: FRONT.deep, still: true });
  s.push({ k: 'rect', x: 310, y: 370, w: 940, h: 240, rx: 120, fill: IVORY, stroke: INK, sw: 8, still: true });
  // 컵
  s.push({ k: 'circle', cx: 580, cy: 500, r: 36, stroke: INK, sw: 14, still: true });
  s.push({ k: 'path', d: 'M 420 430 L 560 430 L 550 560 Q 546 580 526 580 L 454 580 Q 434 580 430 560 Z', fill: FRONT.bg, stroke: INK, sw: 8, still: true });
  // 김
  for (const x of [455, 500, 540]) s.push({ k: 'path', d: `M ${x} 400 Q ${x - 16} 370 ${x} 345 Q ${x + 16} 320 ${x} 295`, stroke: INK, sw: 8 });
  // 글자 자리
  s.push({ k: 'rect', x: 680, y: 450, w: 420, h: 30, rx: 15, fill: INK, still: true });
  s.push({ k: 'rect', x: 680, y: 510, w: 260, h: 26, rx: 13, fill: FRONT.bg, still: true });
  // 커서
  s.push({ k: 'path', d: 'M 1180 580 L 1180 760 L 1220 724 L 1250 788 L 1280 774 L 1250 712 L 1302 708 Z', fill: INK });
  s.push({ k: 'circle', cx: 220, cy: 220, r: 46, fill: IVORY });
  return { p, shapes: s };
}

/** 서치 콘솔의 리디렉션 오류 — 두 페이지 사이를 맴도는 화살표와 돋보기 */
function searchRedirect(): Art {
  const p = { bg: PAPER, tone: INFRA.tone, deep: INFRA.deep };
  const s: Shape[] = [];
  // 두 페이지
  for (const [x, f] of [[220, INFRA.tone], [700, INFRA.bg]] as const) {
    s.push({ k: 'rect', x, y: 260, w: 320, h: 420, rx: 22, fill: f, still: true });
    for (let i = 0; i < 4; i++) s.push({ k: 'rect', x: x + 40, y: 320 + i * 60, w: 200 - (i % 2) * 60, h: 18, rx: 9, fill: IVORY, still: true });
  }
  // 맴도는 리디렉션
  s.push({ k: 'path', d: 'M 380 240 C 380 120, 860 120, 860 230', stroke: INK, sw: 10 });
  s.push({ k: 'path', d: 'M 828 205 L 860 240 L 892 205', stroke: INK, sw: 10 });
  s.push({ k: 'path', d: 'M 860 700 C 860 820, 380 820, 380 710', stroke: INK, sw: 10 });
  s.push({ k: 'path', d: 'M 348 735 L 380 700 L 412 735', stroke: INK, sw: 10 });
  // 돋보기
  s.push({ k: 'path', d: 'M 1290 590 L 1420 720', stroke: INK, sw: 40, still: true });
  s.push({ k: 'circle', cx: 1210, cy: 500, r: 130, fill: IVORY, stroke: INK, sw: 26, still: true });
  s.push({ k: 'rect', x: 1150, y: 480, w: 120, h: 40, rx: 20, fill: INFRA.bg, still: true });
  return { p, shapes: s };
}

/** Bottom Tab Navigator 없애기 — 폰 아래로 빠져나가는 탭 바 */
function hideBottomTab(): Art {
  const p = { bg: PAPER, tone: FRONT.tone, deep: FRONT.deep };
  const s: Shape[] = [];
  phone(s, 560, 110, 480, 700, INK, IVORY);
  // 화면 내용
  s.push({ k: 'rect', x: 620, y: 200, w: 360, h: 200, rx: 18, fill: FRONT.tone, still: true });
  for (let i = 0; i < 4; i++) s.push({ k: 'rect', x: 620, y: 440 + i * 60, w: 360 - (i % 2) * 120, h: 24, rx: 12, fill: i === 0 ? INK : FRONT.tone, still: true });
  // 빠져나가는 탭 바
  s.push({ k: 'rect', x: 600, y: 760, w: 400, h: 100, rx: 26, fill: FRONT.deep });
  for (let i = 0; i < 4; i++) s.push({ k: 'circle', cx: 660 + i * 93, cy: 810, r: 18, fill: i === 0 ? IVORY : FRONT.bg });
  s.push({ k: 'path', d: 'M 1140 560 L 1140 800', stroke: INK, sw: 12, still: true });
  s.push({ k: 'path', d: 'M 1102 762 L 1140 802 L 1178 762', stroke: INK, sw: 12, still: true });
  s.push({ k: 'circle', cx: 300, cy: 300, r: 80, fill: FRONT.bg });
  s.push({ k: 'circle', cx: 1360, cy: 220, r: 30, fill: INK });
  return { p, shapes: s };
}

/** Multer로 이미지 올리고 받아오기 — 폰 → 저장 폴더 → 다시 폰의 세 정거장 */
function imageUpload(): Art {
  const p = { bg: FRONT.deep, tone: FRONT.bg, deep: FRONT.tone };
  const s: Shape[] = [];
  // 파이프
  s.push({ k: 'path', d: 'M 380 500 L 1220 500', stroke: FRONT.bg, sw: 18, still: true });
  // 1: 폰 (FormData)
  phone(s, 240, 330, 200, 340, INK, IVORY);
  s.push({ k: 'rect', x: 280, y: 400, w: 120, h: 90, rx: 10, fill: FRONT.tone, still: true });
  s.push({ k: 'circle', cx: 375, cy: 420, r: 12, fill: IVORY, still: true });
  // 2: 저장 폴더
  s.push({ k: 'path', d: 'M 640 380 L 740 380 L 770 410 L 960 410 L 960 620 L 640 620 Z', fill: FRONT.tone, still: true });
  s.push({ k: 'rect', x: 640, y: 440, w: 320, h: 180, rx: 12, fill: IVORY, still: true });
  s.push({ k: 'rect', x: 760, y: 500, w: 80, h: 60, rx: 8, fill: FRONT.bg, still: true });
  // 3: 받아온 이미지
  s.push({ k: 'rect', x: 1160, y: 340, w: 260, h: 320, rx: 24, fill: IVORY, still: true });
  s.push({ k: 'path', d: 'M 1160 660 L 1160 560 L 1250 480 L 1330 560 L 1420 520 L 1420 660 Z', fill: FRONT.bg, still: true });
  s.push({ k: 'circle', cx: 1350, cy: 420, r: 30, fill: FRONT.tone, still: true });
  // 세 지점 표시
  for (const x of [540, 1060]) s.push({ k: 'circle', cx: x, cy: 500, r: 26, fill: IVORY, stroke: INK, sw: 8 });
  s.push({ k: 'circle', cx: 800, cy: 200, r: 40, fill: FRONT.bg });
  return { p, shapes: s };
}

/** iOS 푸시 알림과 Firebase — 폰 위에 내려온 알림, 종, 그리고 세 개의 에러 */
function iosPush(): Art {
  const p = FRONT;
  const s: Shape[] = [];
  phone(s, 400, 120, 460, 760, INK, FRONT.tone);
  // 알림 배너
  s.push({ k: 'rect', x: 440, y: 200, w: 380, h: 120, rx: 26, fill: IVORY, still: true });
  s.push({ k: 'rect', x: 466, y: 228, w: 64, h: 64, rx: 16, fill: FRONT.deep, still: true });
  s.push({ k: 'rect', x: 556, y: 236, w: 200, h: 18, rx: 9, fill: INK, still: true });
  s.push({ k: 'rect', x: 556, y: 268, w: 140, h: 16, rx: 8, fill: FRONT.bg, still: true });
  // 종
  const bx = 1170, by = 440;
  s.push({ k: 'path', d: `M ${bx - 130} ${by + 120} Q ${bx - 100} ${by + 90} ${bx - 100} ${by} Q ${bx - 100} ${by - 110} ${bx} ${by - 110} Q ${bx + 100} ${by - 110} ${bx + 100} ${by} Q ${bx + 100} ${by + 90} ${bx + 130} ${by + 120} Z`, fill: IVORY, stroke: INK, sw: 9, still: true });
  s.push({ k: 'circle', cx: bx, cy: by + 160, r: 30, fill: INK, still: true });
  s.push({ k: 'circle', cx: bx, cy: by - 130, r: 18, fill: INK, still: true });
  // 에러 셋
  for (const [i, x] of [1060, 1170, 1280].entries()) s.push({ k: 'circle', cx: x, cy: 780, r: 26, fill: i === 2 ? INK : FRONT.deep });
  return { p, shapes: s };
}

/** Jenkins Credential 등록 불가 — 눌러도 아무 일도 없는 Add, 들어가지 못한 열쇠 */
function jenkinsCredential(): Art {
  const p = INFRA;
  const s: Shape[] = [];
  // 양식
  s.push({ k: 'rect', x: 260, y: 170, w: 620, h: 660, rx: 28, fill: IVORY, still: true });
  for (let i = 0; i < 4; i++) {
    s.push({ k: 'rect', x: 310, y: 230 + i * 120, w: 160, h: 18, rx: 9, fill: INFRA.deep, still: true });
    s.push({ k: 'rect', x: 310, y: 262 + i * 120, w: 520, h: 46, rx: 12, fill: 'none', stroke: INFRA.tone, sw: 6, still: true });
  }
  s.push({ k: 'rect', x: 310, y: 720, w: 200, h: 64, rx: 32, fill: INK, still: true });
  s.push({ k: 'rect', x: 360, y: 744, w: 100, h: 16, rx: 8, fill: IVORY, still: true });
  // 열쇠
  s.push({ k: 'circle', cx: 1100, cy: 420, r: 80, stroke: IVORY, sw: 30 });
  s.push({ k: 'rect', x: 1060, y: 500, w: 30, h: 300, rx: 12, fill: IVORY, still: true });
  s.push({ k: 'rect', x: 1090, y: 700, w: 60, h: 28, rx: 6, fill: IVORY, still: true });
  s.push({ k: 'rect', x: 1090, y: 760, w: 44, h: 28, rx: 6, fill: IVORY, still: true });
  // 아무 반응 없는 클릭: 커서와 빈 고리
  s.push({ k: 'circle', cx: 470, cy: 752, r: 70, stroke: INFRA.deep, sw: 6 });
  s.push({ k: 'circle', cx: 1360, cy: 200, r: 44, fill: INFRA.deep });
  return { p, shapes: s };
}

/** Nvidia 드라이버 설치 후 ssh 접속 불가 — 터미널과 GPU 서버 사이의 끊긴 선 */
function nvidiaSsh(): Art {
  const p = { bg: INFRA.deep, tone: INFRA.bg, deep: INFRA.tone };
  const s: Shape[] = [];
  // 터미널
  win(s, 180, 300, 440, 340, INK, INFRA.bg, INFRA.deep);
  s.push({ k: 'path', d: 'M 230 400 L 262 424 L 230 448', stroke: INFRA.tone, sw: 9, still: true });
  s.push({ k: 'rect', x: 285, y: 416, w: 160, h: 16, rx: 8, fill: IVORY, still: true });
  s.push({ k: 'rect', x: 230, y: 480, w: 30, h: 40, rx: 4, fill: INFRA.tone });
  // 끊긴 선
  s.push({ k: 'path', d: 'M 640 470 L 790 470 L 820 430', stroke: INFRA.tone, sw: 12, still: true });
  s.push({ k: 'path', d: 'M 880 510 L 910 470 L 1000 470', stroke: INFRA.tone, sw: 12, still: true });
  // GPU 서버
  serverBox(s, 1020, 220, 380, 200, INFRA.bg, INFRA.tone, IVORY);
  s.push({ k: 'rect', x: 1020, y: 440, w: 380, h: 220, rx: 16, fill: IVORY, still: true });
  for (const cx of [1120, 1300]) {
    s.push({ k: 'circle', cx, cy: 550, r: 70, fill: INFRA.tone, still: true });
    s.push({ k: 'circle', cx, cy: 550, r: 20, fill: INK, still: true });
  }
  s.push({ k: 'circle', cx: 300, cy: 820, r: 34, fill: INFRA.bg });
  return { p, shapes: s };
}

/** 젠킨스에서 도커 이미지 빌드 — 저장소 → 빌드 → 이미지 → 레지스트리, 한 단계에서 멈춘다 */
function jenkinsDocker(): Art {
  const p = { bg: INFRA.tone, tone: INFRA.bg, deep: INFRA.deep };
  const s: Shape[] = [];
  const xs = [260, 600, 940, 1280];
  // 선은 멈춘 이미지 단계에서 끝난다. 레지스트리까지 이으면 '닿지 못했다'가 안 읽힌다
  s.push({ k: 'rect', x: 260, y: 492, w: 810, h: 16, rx: 8, fill: INFRA.deep, still: true });
  // 1 저장소: 브랜치 모양
  s.push({ k: 'circle', cx: xs[0], cy: 500, r: 120, fill: IVORY, still: true });
  s.push({ k: 'path', d: 'M 230 440 L 230 560 M 230 520 Q 230 470 290 470', stroke: INK, sw: 12, still: true });
  for (const [x, y] of [[230, 440], [230, 560], [290, 465]]) s.push({ k: 'circle', cx: x, cy: y, r: 16, fill: INK, still: true });
  // 2 빌드: 톱니
  for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; s.push({ k: 'circle', cx: xs[1] + Math.cos(a) * 100, cy: 500 + Math.sin(a) * 100, r: 26, fill: INFRA.deep, still: true }); }
  s.push({ k: 'circle', cx: xs[1], cy: 500, r: 105, fill: INFRA.deep, still: true });
  s.push({ k: 'circle', cx: xs[1], cy: 500, r: 40, fill: INFRA.tone, still: true });
  // 3 이미지: 멈춘 단계
  container(s, xs[2] - 130, 420, 260, 160, '#cc785c', '#e6ad94');
  s.push({ k: 'circle', cx: xs[2] + 120, cy: 410, r: 36, fill: INK, still: true });
  s.push({ k: 'rect', x: xs[2] + 115, y: 388, w: 10, h: 28, rx: 4, fill: IVORY, still: true });
  s.push({ k: 'circle', cx: xs[2] + 120, cy: 430, r: 6, fill: IVORY, still: true });
  // 4 레지스트리: 쌓인 판 (아직 닿지 못함)
  for (let i = 0; i < 3; i++) s.push({ k: 'rect', x: xs[3] - 110, y: 400 + i * 70, w: 220, h: 56, rx: 14, fill: 'none', stroke: INFRA.deep, sw: 6, still: true });
  s.push({ k: 'circle', cx: 260, cy: 200, r: 40, fill: IVORY });
  return { p, shapes: s };
}

/** [React Native] 앱에서 달력 구현하기 — 고리 달린 달력과 고른 기간 */
function rnCalendar(): Art {
  const p = { bg: FRONT.tone, tone: FRONT.bg, deep: FRONT.deep };
  const s: Shape[] = [];
  s.push({ k: 'rect', x: 340, y: 170, w: 920, h: 680, rx: 34, fill: IVORY, still: true });
  s.push({ k: 'rect', x: 340, y: 170, w: 920, h: 140, rx: 34, fill: FRONT.deep, still: true });
  s.push({ k: 'rect', x: 340, y: 270, w: 920, h: 40, fill: FRONT.deep, rx: 0, still: true });
  for (const x of [520, 1080]) s.push({ k: 'rect', x: x - 14, y: 130, w: 28, h: 90, rx: 14, fill: INK, still: true });
  s.push({ k: 'rect', x: 400, y: 222, w: 220, h: 28, rx: 14, fill: IVORY, still: true });
  // 날짜 칸 7 × 4, 고른 기간
  const sel = (i: number) => i >= 9 && i <= 13;
  for (let i = 0; i < 28; i++) {
    const c = i % 7, r = Math.floor(i / 7);
    const x = 390 + c * 120, y = 350 + r * 116;
    if (sel(i)) s.push({ k: 'rect', x: x - 12, y: y - 12, w: 104, h: 104, rx: i === 9 || i === 13 ? 52 : 0, fill: FRONT.tone, still: true });
    s.push({ k: 'circle', cx: x + 40, cy: y + 40, r: i === 9 || i === 13 ? 40 : 14, fill: i === 9 || i === 13 ? FRONT.deep : sel(i) ? IVORY : FRONT.bg, still: true });
  }
  s.push({ k: 'circle', cx: 200, cy: 800, r: 40, fill: IVORY });
  s.push({ k: 'circle', cx: 1420, cy: 220, r: 30, fill: INK });
  return { p, shapes: s };
}

export const COVER_ART: Record<string, () => Art> = {
  'claude-conjectures': conjectureStars,
  'heuristic-learning': codeBreakout,
  'looped-transformer': loopTrack,
  'human-on-the-loop': vigilanceClock,
  'biology-for-ai-engineers': biologyPrimer,
  'git-hotfix-revert-trap': gitRevert,
  'offset-vs-cursor-pagination': pagination,
  'one-way-hash-migration': oneWayHash,
  'language-as-compile-target': compileTarget,
  'kv-cache-per-request': kvCache,
  'unknown-gpu': unknownGpu,
  'ai-coding-orchestrator': orchestrator,
  'harness-engineering': harness,
  'harness-engineering-agent-orchestration': agentTdd,
  'harness-engineering-state-provisioning': stateProvisioning,
  'persona-agent-and-memory': personaMemory,
  'agent-visual-verification': visualVerification,
  'embedding-vector-space': embeddingSpace,
  'model-debt': modelDebt,
  'compiling-myself': compilingMyself,
  'mixed-content': mixedContent,
  'fastapi-redirect': fastapiRedirect,
  'ai-on-app': aiOnApp,
  'rn-silent-failures': rnSilent,
  'harbor-registry-troubleshooting': harbor,
  'server-build': serverBuild,
  'git-clone-error': gitCloneError,
  'airflow-docker-error': airflowGcc,
  'server-benchmark': serverBenchmark,
  'liquidctl': liquidctl,
  'pyqt5-m1-mac-install-error': pyqtM1,
  'k8s-add-worker-node': addWorkerNode,
  'rn-textinput-string-to-number': textinputNumber,
  'rn-auth-navigation-branching': authBranch,
  'rn-rounded-triangle': roundedTriangle,
  'jsx-curly-braces': jsxBraces,
  'rn-overlapping-layers': overlappingLayers,
  'k8s-install-error': k8sRefused,
  'warp': warpTerminal,
  'serial-port': serialPort,
  'top1-top5-accuracy': topkAccuracy,
  'cam-class-activation-map': camHeatmap,
  'tensor-mutable-copy': tensorCopy,
  'ios-review-status-discord': iosReviewBot,
  'mobile-touch-interaction': touchNoHover,
  'buy-me-a-coffee-button': coffeeButton,
  'search-console-redirect-error': searchRedirect,
  'rn-hide-bottom-tab-navigator': hideBottomTab,
  'rn-image-upload-pipeline': imageUpload,
  'rn-ios-firebase-push-errors': iosPush,
  'k8s-jenkins-credential-error': jenkinsCredential,
  'ubuntu-nvidia-driver-ssh-error': nvidiaSsh,
  'jenkins-docker-build-issues': jenkinsDocker,
  'rn-calendar-implementation': rnCalendar,
};
