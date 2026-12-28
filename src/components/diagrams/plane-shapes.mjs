/**
 * PlaneMap에 넘기는 도형. 『행렬 기하학』의 그림에서 되풀이해 쓴다.
 * 글자 F는 좌우·상하 어느 쪽으로도 대칭이 아니어서 회전과 뒤집힘이 구별된다.
 */
export const letterF = [
  [0, 0], [0.4, 0], [0.4, 0.8], [1, 0.8], [1, 1.2], [0.4, 1.2], [0.4, 1.6], [1.3, 1.6], [1.3, 2], [0, 2],
];

/** 행렬(행 우선)을 점들에 곱한다 */
export const apply = (m, points) => points.map(([x, y]) => [m[0][0] * x + m[0][1] * y, m[1][0] * x + m[1][1] * y]);

/** 표준 격자를 임의의 함수로 옮긴 꺾은선 묶음. 선형이 아닌 변환을 그릴 때 쓴다 */
export const warpGrid = (fn, from = -4, to = 6) => {
  const lines = [];
  for (let k = from; k <= to; k++) {
    const t = Array.from({ length: 81 }, (_, i) => from + ((to - from) * i) / 80);
    lines.push({ points: t.map((s) => fn(k, s)), thin: true }, { points: t.map((s) => fn(s, k)), thin: true });
  }
  return lines;
};

/** 3차원 점을 비스듬히 본 평면 좌표로 옮긴다. x축은 왼쪽 아래, y축은 오른쪽, z축은 위쪽 */
export const iso = ([x, y, z]) => [-0.6 * x + 0.95 * y, -0.38 * x - 0.14 * y + z];

/** 3차원 좌표축 세 개 (PlaneMap의 vectors에 펼쳐 넣는다) */
export const axes3 = (len = 2) => [
  { to: iso([len, 0, 0]), muted: true, label: '$x$' },
  { to: iso([0, len, 0]), muted: true, label: '$y$' },
  { to: iso([0, 0, len]), muted: true, label: '$z$' },
];

/** 꼭짓점 at에서 u, v 방향으로 그린 직각 표시. map에 iso를 주면 3차원에서 그린다 */
export const rightAngle = (at, u, v, size = 0.2, map = (p) => p) => {
  const unit = (w) => w.map((c) => (c * size) / Math.hypot(...w));
  const [a, b] = [unit(u), unit(v)];
  const add = (...ps) => ps[0].map((_, i) => ps.reduce((t, p) => t + p[i], 0));
  return { points: [add(at, a), add(at, a, b), add(at, b)].map(map), fine: true };
};

/** 3×3 행렬(행 우선)을 3차원 점에 곱한다 */
export const mul3 = (m, p) => m.map((row) => row[0] * p[0] + row[1] * p[1] + row[2] * p[2]);

/** 중심 c, 반지름 r인 원호의 점들. 각은 도 단위 */
export const arc = (c, r, from, to, steps = 48) => Array.from({ length: steps + 1 }, (_, i) => {
  const a = ((from + ((to - from) * i) / steps) * Math.PI) / 180;
  return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)];
});

/** 단위원 */
export const circle = arc([0, 0], 1, 0, 360, 72);

/** 꺾은선의 끝에 화살촉을 붙인다. PlaneMap의 curves와 vectors에 나누어 넣는다 */
export const arrowEnd = (points, extra = {}) => ({ from: points[points.length - 8], to: points[points.length - 1], ...extra });
