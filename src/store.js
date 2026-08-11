/* ==================== Store: Save / Load / Draft ==================== */

import { state, replaceState } from './state.js';
import { renderMarkdown } from './render/markdown.js';
import { getTemplate } from './templates/registry.js';
import { RESUME_BASE_CSS } from './render/resume-css.js';
import { getColorScheme, schemeToCSS, getFontFamily, getBgColor } from './theme/presets.js';
import { loadFontCSS } from './theme/fonts.js';

/* ---- Save to self-contained HTML file ---- */
export async function saveHTML() {
  const mdHTML = renderMarkdown(state.markdown);
  const tpl = getTemplate(state.templateId);
  const scheme = getColorScheme(state.colorScheme);
  const resumeHTML = tpl.render(mdHTML, { personal: state.personal, scheme });
  const fontCSS = await loadFontCSS();

  const t = state.typography || {};
  const fontFamily = getFontFamily(t.fontFamily || 'system');
  const cssVars = [
    `--rv-font-family:${fontFamily}`,
    `--rv-font-size:${t.fontSize ?? 15}px`,
    `--rv-line-height:${t.lineHeight ?? 1.8}`,
    `--rv-letter-spacing:${t.letterSpacing ?? 0.3}px`,
    `--rv-p-spacing:${t.paragraphSpacing ?? 8}px`,
    `--rv-text-align:${t.textAlign || 'justify'}`,
    `--rv-content-padding:${t.contentPadding ?? 20}px`,
    `--rv-primary:${scheme.primary}`,
    `--rv-secondary:${scheme.secondary}`,
    `--rv-bg:${getBgColor(scheme, state.bgOverride)}`,
    `--rv-text-color:${scheme.text}`,
    `--rv-accent:${scheme.accent}`,
  ].join(';');

  const printCSS = `@media print{
    @page{size:A4;margin:0}
    body{margin:0;background:#fff}
    .rv{box-shadow:none!important;margin:0!important;border-radius:0!important}
    .r-header{print-color-adjust:exact;-webkit-print-color-adjust:exact}
  }`;

  const title = (state.personal.name || '简历') + ' - 简历';
  const allCSS = `${fontCSS}\n${RESUME_BASE_CSS}\n.rv{${cssVars}}\n${tpl.css}\n${printCSS}`;
  const stateJSON = JSON.stringify(state).replace(/</g, '\\u003c');

  const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<style>${allCSS}</style>
</head>
<body style="margin:0;padding:0">
${resumeHTML}
<script type="application/json" id="__resume_state__">${stateJSON}<\/script>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = (state.personal.name || '简历') + '.html';
  a.click();
  URL.revokeObjectURL(a.href);
}

/* ---- Load from saved HTML file ---- */
export function loadHTML(text) {
  const m = text.match(/<script type="application\/json" id="__resume_state__">([\s\S]*?)<\/script>/);
  if (!m) {
    alert('该文件不是有效的简历网页（缺少状态数据）');
    return false;
  }

  const json = m[1].replace(/\\u003c/g, '<');
  let data;
  try {
    data = JSON.parse(json);
  } catch (_) {
    alert('简历数据解析失败');
    return false;
  }

  if (!data || !data.markdown) {
    alert('简历数据不完整');
    return false;
  }

  replaceState({
    markdown: data.markdown,
    personal: data.personal || state.personal,
    templateId: data.templateId || 'colorblock',
    colorScheme: data.colorScheme || data.themeId || 'cool-deep-blue',
    bgOverride: data.bgOverride || null,
    typography: data.typography || state.typography,
    splitRatio: data.splitRatio ?? 0.42,
    cursorPos: data.cursorPos || null,
  });

  return true;
}

/* ---- localStorage draft ---- */
const DRAFT_KEY = 'resume-draft';

let draftTimer = null;
export function saveDraft() {
  clearTimeout(draftTimer);
  draftTimer = setTimeout(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(state));
    } catch (_) {}
  }, 800);
}

export function loadDraft() {
  try {
    const s = localStorage.getItem(DRAFT_KEY);
    if (!s) return null;
    const d = JSON.parse(s);
    if (!d || !d.markdown) return null;
    return d;
  } catch (_) {
    return null;
  }
}

function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
