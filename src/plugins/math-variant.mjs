/**
 * KaTeX의 MathML에서 굵은 글자·흑판체·필기체를 유니코드 수학 글자로 바꾼다.
 *
 * KaTeX는 \mathbf{v}를 <mi mathvariant="bold">v</mi>로 내보내는데, MathML Core를 따르는
 * 크롬은 mathvariant 가운데 normal만 지원한다. 그래서 \mathbf{v}가 보통의 기울임체 v로,
 * \mathbb{R}과 \mathcal{F}가 그냥 R과 F로 나온다. 글자 자체를 바꾸면 모든 브라우저에서 같게 보인다.
 *
 * \det A, \cos\alpha\cos\beta의 함수 이름 앞뒤 간격도 MathML 출력에서 빠져 detA, cosαcosβ로
 * 붙어 나온다. KaTeX가 함수 이름 뒤에 넣는 U+2061(함수 적용) 표시를 찾아 얇은 간격을 넣는다.
 *
 * 거꾸로 벌어지는 것도 둘 있다. 등호나 괄호 뒤의 음수 부호를 뺄셈 기호로 보아 = − 2로,
 * 길이 기호를 이항 연산자로 보아 ∥ v ∥로 띄운다. 앞의 것은 form="prefix"로, 뒤의 것은 간격 0으로 바로잡는다.
 *
 * \overset{\mathcal{L}}{\longleftrightarrow}는 <mo><mover>…</mover></mo>로 나온다. mo는 글자만 담는 요소라
 * 크롬이 안쪽 mover를 배치하지 않고 ℒ을 화살표 오른쪽에 늘어놓는다. 요소를 감싼 mo를 벗겨 낸다.
 *
 * \lambda_{\max}는 msub 안에 U+2061까지 세 요소가 들어가 나온다. msub의 자식은 둘이어야 하므로
 * 크롬이 첨자로 배치하지 않고 λmax로 늘어놓는다. 첨자 요소 안의 U+2061을 뺀다.
 */
import katex from 'katex';

// [대문자 A, 소문자 a, 숫자 0]의 시작 코드. 없는 것은 null
const BASE = {
  bold: [0x1d400, 0x1d41a, 0x1d7ce],
  'double-struck': [0x1d538, 0x1d552, 0x1d7d8],
  script: [0x1d49c, 0x1d4b6, null],
  'sans-serif': [0x1d5a0, 0x1d5ba, 0x1d7e2],
};

// 유니코드가 수학 글자 구역이 아니라 예전 자리에 둔 글자들
const EXCEPTION = {
  'double-struck': { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' },
  script: { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ', e: 'ℯ', g: 'ℊ', o: 'ℴ' },
};

const THIN = '0.1667em';
const APPLY = '\u2061';

/** 바꿀 수 없는 글자가 하나라도 있으면 null */
function convert(text, variant) {
  const base = BASE[variant];
  if (!base || !text) return null;
  let out = '';
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    const at = /[A-Z]/.test(ch) ? [0, 65] : /[a-z]/.test(ch) ? [1, 97] : /[0-9]/.test(ch) ? [2, 48] : null;
    if (EXCEPTION[variant]?.[ch]) out += EXCEPTION[variant][ch];
    else if (at && base[at[0]] !== null) out += String.fromCodePoint(base[at[0]] + code - at[1]);
    else return null;
  }
  return out;
}

/** 다이어그램 라벨과 캡션에서 쓰는 KaTeX 렌더링 */
export function renderMath(tex) {
  return katex
    .renderToString(tex, { output: 'mathml', throwOnError: false, strict: false })
    .replace(/<(mi|mn|mo|mtext) mathvariant="([a-z-]+)">([^<]*)<\/\1>/g, (all, tag, variant, text) => {
      const mapped = convert(text, variant);
      return mapped ? `<${tag}>${mapped}</${tag}>` : all;
    })
    .replace(/<mo stretchy="false">∥<\/mo>/g, '<mo stretchy="false" lspace="0" rspace="0">∥</mo>')
    .replace(new RegExp(`<mo>${APPLY}</mo>(</m(?:sub|sup|subsup|under|over|underover)>)`, 'g'), '$1')
    .replace(new RegExp(`(<mo>${APPLY}</mo>)(?!<mo[^>]*>[([{])`, 'g'), `$1<mspace width="${THIN}"></mspace>`);
}

/** 첨자 요소는 자식 수가 정해져 있어서 함수 적용 표시가 끼면 첨자로 배치되지 않는다 */
const SCRIPTS = new Set(['msub', 'msup', 'msubsup', 'munder', 'mover', 'munderover']);

const textOf = (node) => (node?.children?.length === 1 && node.children[0].type === 'text' ? node.children[0].value : '');
const space = () => ({ type: 'element', tagName: 'mspace', properties: { width: THIN }, children: [] });

/** 함수 이름의 앞뒤에 얇은 간격을 넣는다. 여는 괄호 앞과 연산자 뒤에는 넣지 않는다 */
function spaceFunctions(children) {
  const out = [];
  children.forEach((node, i) => {
    const isName = children[i + 1]?.tagName === 'mo' && textOf(children[i + 1]) === APPLY;
    const prev = children[i - 1];
    if (isName && prev && !['mo', 'mspace'].includes(prev.tagName)) out.push(space());
    out.push(node);
    const next = children[i + 1];
    if (node.tagName === 'mo' && textOf(node) === APPLY && next && next.tagName !== 'mspace' && !(next.tagName === 'mo' && /^[([{]$/.test(textOf(next)))) out.push(space());
  });
  return out;
}

// 이 기호 바로 뒤의 −, ±는 뺄셈이 아니라 부호다
const BEFORE_SIGN = new Set(['=', '≠', '≈', '≤', '≥', '<', '>', '∈', '→', '(', '[', '{', ',', '/', '⋅', '×']);

/** 부호와 길이 기호의 간격을 바로잡는다 */
function tightenOperators(children) {
  children.forEach((node, i) => {
    // 제곱이 붙은 길이 기호는 msup 안에 들어 있다
    const base = ['msup', 'msub', 'msubsup'].includes(node.tagName) ? node.children[0] : node;
    if (base?.tagName === 'mo' && textOf(base) === '∥') Object.assign(base.properties, { lspace: '0', rspace: '0' });
    if (node.tagName !== 'mo') return;
    const text = textOf(node);
    const prev = children[i - 1];
    if ((text === '−' || text === '±') && prev?.tagName === 'mo' && BEFORE_SIGN.has(textOf(prev))) node.properties.form = 'prefix';
  });
}

/** 다른 요소를 감싼 mo를 벗긴다. 안쪽이 여럿이면 mrow로 묶는다. 간격이 지정된 mo(\bmod)는 그대로 둔다 */
function unwrapOperators(children) {
  return children.map((node) => {
    let inner = node;
    while (inner.tagName === 'mo' && !inner.properties?.lspace && inner.children.some((child) => child.type === 'element')) {
      inner = inner.children.length === 1 ? inner.children[0] : { type: 'element', tagName: 'mrow', properties: {}, children: inner.children };
    }
    return inner;
  });
}

/** 본문 수식용. rehypeKatex 뒤에 둔다 */
export default function rehypeMathVariant() {
  const walk = (node) => {
    if (SCRIPTS.has(node.tagName)) node.children = node.children.filter((child) => !(child.tagName === 'mo' && textOf(child) === APPLY));
    if (node.children) node.children = unwrapOperators(node.children);
    const key = node.properties && ['mathvariant', 'mathVariant'].find((k) => node.properties[k]);
    if (key && node.children?.length === 1 && node.children[0].type === 'text') {
      const mapped = convert(node.children[0].value, node.properties[key]);
      if (mapped) {
        node.children[0].value = mapped;
        delete node.properties[key];
      }
    }
    if (node.tagName === 'mrow' || node.tagName === 'mstyle' || node.tagName === 'mtd') {
      tightenOperators(node.children);
      node.children = spaceFunctions(node.children);
    }
    node.children?.forEach(walk);
  };
  return walk;
}
