/**
 * 소제목 맨 앞의 `▍` 표시를 화면에서 지운다 (2026-12 글 페이지 개편).
 *
 * 블로그 원고는 `## ▍제목`으로 쓰는 관례가 있다 (blog-post 스킬). 원고는 그대로 두고 렌더에서만 뗀다.
 * rehype-slug **뒤에** 돌려야 한다 — 앞에서 떼면 헤딩 id가 바뀌어 밖에서 걸어 둔 #앵커 링크가 깨진다.
 */
const MARK = /^\s*[▍▌▎▏]\s*/;

function strip(node) {
  // 헤딩 안의 첫 텍스트 노드 하나만 본다
  for (const child of node.children ?? []) {
    if (child.type === 'text') {
      if (MARK.test(child.value)) child.value = child.value.replace(MARK, '');
      return true;
    }
    if (child.type === 'element' && strip(child)) return true;
  }
  return false;
}

function walk(node) {
  if (node.type === 'element' && /^h[1-6]$/.test(node.tagName)) {
    strip(node);
    return;
  }
  for (const child of node.children ?? []) walk(child);
}

export default function rehypeStripHeadingMark() {
  return (tree) => walk(tree);
}
