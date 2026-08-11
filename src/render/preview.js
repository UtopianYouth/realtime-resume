/* ==================== Preview Builder ==================== */
/* CSS injection: base → color scheme variables → template. */

import { state, subscribe } from '../state.js';
import { renderMarkdown } from './markdown.js';
import { getTemplate } from '../templates/registry.js';
import { paginate } from '../pagination/paginate.js';
import { RESUME_BASE_CSS } from './resume-css.js';
import { processImages } from '../export/image-policy.js';
import { getColorScheme, schemeToCSS, getFontFamily, getBgColor } from '../theme/presets.js';
import { loadFontCSS } from '../theme/fonts.js';

let previewTimer = null;
let renderId = 0;

export function schedulePreview() {
  clearTimeout(previewTimer);
  previewTimer = setTimeout(renderPreview, 280);
}

/** Generate inline CSS variables from typography + color scheme. */
function allVars() {
  const t = state.typography || {};
  const fontFamily = getFontFamily(t.fontFamily || 'system');
  const colorScheme = getColorScheme(state.colorScheme);
  const bg = getBgColor(colorScheme, state.bgOverride);
  return [
    // Typography
    `--rv-font-family:${fontFamily}`,
    `--rv-font-size:${t.fontSize ?? 15}px`,
    `--rv-line-height:${t.lineHeight ?? 1.8}`,
    `--rv-letter-spacing:${t.letterSpacing ?? 0.3}px`,
    `--rv-p-spacing:${t.paragraphSpacing ?? 8}px`,
    `--rv-text-align:${t.textAlign || 'justify'}`,
    `--rv-content-padding:${t.contentPadding ?? 20}px`,
    // Color scheme
    `--rv-primary:${colorScheme.primary}`,
    `--rv-secondary:${colorScheme.secondary}`,
    `--rv-bg:${bg}`,
    `--rv-text-color:${colorScheme.text}`,
    `--rv-accent:${colorScheme.accent}`,
  ].join(';');
}

export async function renderPreview() {
  const myId = ++renderId;
  const iframe = document.getElementById('pv');
  if (!iframe) return Promise.resolve();

  // 0. Load built-in fonts (async, cached after first load)
  const fontCSS = await loadFontCSS();

  // 1. Markdown → sanitized HTML
  const mdHTML = renderMarkdown(state.markdown);

  // 2. Template wraps it in its layout
  const tpl = getTemplate(state.templateId);
  const scheme = getColorScheme(state.colorScheme);
  const resumeHTML = tpl.render(mdHTML, {
    personal: state.personal,
    scheme,
  });

  // 3. Gather CSS: base → template (colors via --rv-* variables)
  const varsCSS = `.rv{${allVars()}}`;
  const srcdoc = `<!doctype html><html><head><meta charset="utf-8">
<style>${fontCSS}\n${RESUME_BASE_CSS}\n${varsCSS}\n${tpl.css}</style></head>
<body style="margin:0;padding:0">
<div id="a4meas" style="position:absolute;left:-99999px;top:0;width:794px;pointer-events:none;">${resumeHTML}</div>
<div class="a4-spread" id="a4spread"></div>
</body></html>`;

  return new Promise(resolve => {
    iframe.onload = async () => {
      if (myId !== renderId) { resolve(); return; }

      const doc = iframe.contentDocument;
      if (!doc) { resolve(); return; }

      const meas = doc.getElementById('a4meas');
      const rvEl = meas && meas.firstElementChild;
      if (!rvEl) { resolve(); return; }

      try {
        processImages(rvEl);
        const { pages, pageW, pageH } = await paginate(doc, rvEl, tpl.pageConfig);

        if (myId !== renderId) { resolve(); return; }

        const spread = doc.getElementById('a4spread');
        spread.innerHTML = '';
        const cls = rvEl.className || '';
        const sty = rvEl.getAttribute('style') || '';

        for (let i = 0; i < pages.length; i++) {
          const page = doc.createElement('div');
          page.className = 'a4-page';
          page.style.width = pageW + 'px';
          page.style.height = pageH + 'px';

          const content = doc.createElement('div');
          content.className = 'a4-content';
          content.innerHTML = `<div class="${cls}" style="${sty}">${pages[i]}</div>`;
          page.appendChild(content);

          const num = doc.createElement('span');
          num.className = 'a4-page-num';
          num.textContent = `${i + 1} / ${pages.length}`;
          page.appendChild(num);

          spread.appendChild(page);
        }

        fitPreview();
      } catch (e) {
        console.error('Pagination error:', e);
      }
      resolve();
    };
    iframe.srcdoc = srcdoc;
  });
}

export function fitPreview() {
  const iframe = document.getElementById('pv');
  if (!iframe) return;
  try {
    const doc = iframe.contentDocument;
    if (!doc) return;
    const spread = doc.getElementById('a4spread');
    if (!spread) return;
    const iframeW = iframe.clientWidth;
    const pageW = 794;
    const scale = Math.min(1, (iframeW - 32) / pageW);
    spread.style.transform = scale < 1 ? `scale(${scale})` : 'none';
    spread.style.transformOrigin = 'top center';
    iframe.style.height = (spread.scrollHeight * scale + 48) + 'px';
  } catch (_) {}
}

export function initPreview() {
  subscribe(() => schedulePreview());
  window.addEventListener('resize', () => {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(fitPreview, 150);
  });
  const iframe = document.getElementById('pv');
  if (iframe) iframe.addEventListener('load', fitPreview);
  renderPreview();
}
