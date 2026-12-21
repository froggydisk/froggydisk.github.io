/**
 * 글 커버 자동 생성.
 *
 * 글마다 이미지를 손으로 만들지 않는다. 대표 태그로 색 계열을 고르고, 슬러그 해시로
 * 구도와 도형 위치를 정한다. 같은 글은 언제 빌드해도 같은 그림이 나온다.
 * 커버는 '그림'이라 테마 토큰을 따르지 않는다 (다크에서도 색이 같다).
 */

import { COVER_ART } from './cover-art';

export interface Palette {
  bg: string;
  tone: string;
  deep: string;
}

const IVORY = '#faf9f5';
const INK = '#141413';

/** 계열 다섯 + 기본. 사이트 액센트(클레이)와 같은 채도·명도대에서 고른 흙빛 색이다 */
const FAMILY: Record<string, Palette> = {
  ai: { bg: '#cc785c', tone: '#e6ad94', deep: '#6e3522' },
  ml: { bg: '#d3a04a', tone: '#ecca8c', deep: '#6f4f19' },
  frontend: { bg: '#6f9a86', tone: '#a8c8b8', deep: '#2b4d40' },
  infra: { bg: '#6a87a5', tone: '#a9bdd2', deep: '#283d53' },
  data: { bg: '#977aa0', tone: '#c9b4cd', deep: '#47304e' },
  base: { bg: '#a9a191', tone: '#d3cdbf', deep: '#45413a' },
};

const TAG_FAMILY: Record<string, keyof typeof FAMILY> = {
  AI: 'ai', LLM: 'ai', Agent: 'ai', 'Harness Engineering': 'ai',
  'Deep Learning': 'ml', Pytorch: 'ml', GPU: 'ml', Hardware: 'ml',
  'React Native': 'frontend', React: 'frontend', Next: 'frontend', CSS: 'frontend',
  JavaScript: 'frontend', Mobile: 'frontend',
  Kubernetes: 'infra', DevOps: 'infra', Docker: 'infra', Linux: 'infra', Server: 'infra',
  Tools: 'infra', Git: 'infra',
  Database: 'data', Security: 'data', Python: 'data', API: 'data',
};

export type Family = keyof typeof FAMILY;

/** 태그가 속한 색 묶음. 아카이브 탭도 이 묶음을 쓴다 — 탭과 커버 색이 맞아야 한다 */
export function familyOf(tag?: string): Family {
  return (tag && TAG_FAMILY[tag]) || 'base';
}

export function paletteFor(tag?: string): Palette {
  return FAMILY[(tag && TAG_FAMILY[tag]) || 'base'];
}

/** FNV-1a. 슬러그 하나로 난수열을 고정한다 */
function hash(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function rng(seed: number) {
  let a = seed || 1;
  return () => {
    // mulberry32
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** still: 떠다니지 않는 도형. 손으로 짠 커버(cover-art.ts)에서 틀 안의 세부를 고정할 때 쓴다 */
export type Shape = (
  | { k: 'circle'; cx: number; cy: number; r: number; fill?: string; stroke?: string; sw?: number }
  | { k: 'rect'; x: number; y: number; w: number; h: number; rx: number; fill?: string; stroke?: string; sw?: number }
  | { k: 'path'; d: string; fill?: string; stroke?: string; sw?: number }
) & { still?: boolean };

/** 화면 좌표계: 1600 × 1000 (16:10) */
export const W = 1600;
export const H = 1000;

/** 글 내용에 맞춰 손으로 짠 커버가 있는 글인지. 있으면 frontmatter image보다 앞선다 */
export function hasCoverArt(slug: string): boolean {
  return slug in COVER_ART;
}

export function coverShapes(slug: string, tag?: string): { p: Palette; shapes: Shape[] } {
  const art = COVER_ART[slug];
  if (art) return art();
  const base = paletteFor(tag);
  const r = rng(hash(slug));
  // 같은 계열이 줄줄이 붙어도 단조롭지 않게 바탕 명도를 셋 중 하나로 고른다
  const v = r();
  const p: Palette =
    v < 0.34 ? base
    : v < 0.58 ? { bg: base.tone, tone: base.bg, deep: base.deep }
    : v < 0.84 ? { bg: '#ebe5d8', tone: base.tone, deep: base.bg }
    : { bg: base.deep, tone: base.bg, deep: base.tone };
  const dark = v >= 0.84;
  const ink = dark ? IVORY : INK;
  const ivory = dark ? base.tone : IVORY;
  const pick = <T,>(xs: T[]) => xs[Math.floor(r() * xs.length)];
  const between = (a: number, b: number) => a + r() * (b - a);
  const s: Shape[] = [];
  const motif = Math.floor(r() * 6);

  if (motif === 0) {
    // 궤도: 큰 원 하나와 비켜 놓인 고리, 위성 점
    const cx = between(620, 980), cy = between(420, 580), R = between(300, 380);
    s.push({ k: 'circle', cx, cy, r: R, fill: ivory });
    s.push({ k: 'circle', cx: cx + between(-140, 140), cy: cy + between(-90, 90), r: R * between(1.1, 1.3), stroke: ink, sw: 6 });
    s.push({ k: 'circle', cx: cx + R * 0.35, cy: cy - R * 0.2, r: R * 0.32, fill: p.deep });
    for (let i = 0; i < 3; i++) {
      const a = between(0, Math.PI * 2), d = R * between(1.45, 1.7);
      s.push({ k: 'circle', cx: cx + Math.cos(a) * d, cy: cy + Math.sin(a) * d, r: between(14, 30), fill: pick([ink, ivory, p.tone]) });
    }
  } else if (motif === 1) {
    // 쌓인 층: 비스듬히 어긋난 둥근 판
    const n = 4, x0 = between(340, 520), y0 = between(220, 300);
    for (let i = 0; i < n; i++) {
      s.push({
        k: 'rect', x: x0 + i * between(70, 110), y: y0 + i * 110, w: between(620, 760), h: 150, rx: 22,
        fill: i === n - 1 ? ivory : i % 2 ? p.tone : p.deep, stroke: ink, sw: i === n - 1 ? 6 : 0,
      });
    }
    s.push({ k: 'circle', cx: between(1180, 1320), cy: between(220, 320), r: 70, fill: ink });
  } else if (motif === 2) {
    // 점 격자: 일부 칸이 채워지고 호 하나가 지나간다
    const cols = 12, rows = 7, gx = 104, gy = 104, ox = (W - (cols - 1) * gx) / 2, oy = (H - (rows - 1) * gy) / 2;
    for (let i = 0; i < cols; i++)
      for (let j = 0; j < rows; j++) {
        const on = r() < 0.16;
        s.push({ k: 'circle', cx: ox + i * gx, cy: oy + j * gy, r: on ? 30 : 7, fill: on ? pick([ivory, p.deep, ink]) : p.tone });
      }
    const y = between(300, 700);
    s.push({ k: 'path', d: `M ${ox - 60} ${y + 260} Q ${W / 2} ${y - 380} ${W - ox + 60} ${y + 200}`, stroke: ink, sw: 8 });
  } else if (motif === 3) {
    // 동심 호: 한쪽 모서리에서 퍼지는 고리
    const corner = pick([[0, H], [W, H], [0, 0], [W, 0]]);
    const [cx, cy] = corner;
    for (let i = 7; i >= 1; i--) {
      s.push({ k: 'circle', cx, cy, r: i * between(120, 140), fill: i % 2 ? p.tone : p.bg });
    }
    s.push({ k: 'circle', cx, cy, r: 150, fill: ivory });
    s.push({ k: 'circle', cx: W - cx * 0.7 + (cx ? -260 : 260), cy: H - cy * 0.6 + (cy ? -220 : 220), r: 90, fill: ink });
  } else if (motif === 4) {
    // 물결: 가로 띠 여러 겹
    const n = 5;
    for (let i = 0; i < n; i++) {
      const y = 260 + i * 130, a = between(40, 90), ph = between(0, 6);
      // 옆으로 흐르는 애니메이션이 가장자리를 드러내지 않게 양쪽을 120씩 더 그린다
      let d = `M -120 ${y}`;
      for (let x = -120; x <= W + 120; x += 40) d += ` L ${x} ${(y + Math.sin(x / 190 + ph) * a).toFixed(1)}`;
      d += ` L ${W + 120} ${H + 20} L -120 ${H + 20} Z`;
      s.push({ k: 'path', d, fill: [p.tone, ivory, p.deep, p.bg, ink][i] });
    }
    s.push({ k: 'circle', cx: between(1100, 1360), cy: between(150, 230), r: 80, fill: ivory });
  } else {
    // 막대: 높이가 다른 기둥 몇 개와 기준선
    const n = 6, bw = 130, gap = 46, x0 = (W - (n * bw + (n - 1) * gap)) / 2, base = 820;
    for (let i = 0; i < n; i++) {
      const h = between(180, 560);
      s.push({ k: 'rect', x: x0 + i * (bw + gap), y: base - h, w: bw, h, rx: 14, fill: i === Math.floor(n / 2) ? ivory : i % 2 ? p.tone : p.deep });
    }
    s.push({ k: 'rect', x: x0 - 60, y: base, w: n * bw + (n - 1) * gap + 120, h: 8, rx: 4, fill: ink });
    s.push({ k: 'circle', cx: x0 + 2.5 * (bw + gap) + bw / 2, cy: between(160, 240), r: 46, fill: ink });
  }
  return { p, shapes: s };
}
