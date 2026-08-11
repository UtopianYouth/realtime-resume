/* ==================== Template: Timeline ==================== */
import { registerTemplate } from './registry.js';
import { transformBody, contactHTML, photoHTML, esc } from './_shared.js';
import { insertH2Icons } from './h2-icons.js';

const css = `
.rv.timeline{padding:20px var(--rv-content-padding,20px)}
.rv.timeline .r-header{position:relative;padding:4px 110px 8px 0;margin-bottom:6px}
.rv.timeline .r-header .r-photo{position:absolute;right:0;top:0;width:88px;height:110px;border-radius:7px}

/* h2 = section tag (underline) with smart SVG icon */
.rv.timeline h2{display:flex;align-items:center;gap:8px;
  background:transparent;border-bottom:2px solid var(--rv-primary);
  color:var(--rv-primary);border-radius:0;padding:0 0 3px;margin:18px 0 10px;letter-spacing:1px}
.rv.timeline h2:first-of-type{margin-top:0}
.rv.timeline h2 .h2-icon{width:18px;height:18px;flex:0 0 auto;stroke:var(--rv-primary);fill:none}

/* Entry head: flex row */
.rv.timeline .r-entry-head{position:relative;margin-bottom:4px;
  display:flex;justify-content:space-between;align-items:baseline;gap:12px}
.rv.timeline .r-entry-title{color:var(--rv-primary)}
`;

function render(mdHTML, ctx) {
  const { personal } = ctx;
  const { name, subtitle, body } = transformBody(mdHTML);
  const displayName = name || personal.name || '姓名';
  const displaySubtitle = subtitle || personal.title || '';
  const header = `<div class="r-header">${photoHTML(personal)}
    <div class="r-name">${esc(displayName)}</div>
    <div class="r-title">${esc(displaySubtitle)}</div>
    ${contactHTML(personal)}</div>`;
  // Insert smart icons into h2 elements
  const bodyWithIcons = insertH2Icons(body);
  return `<div class="rv timeline">${header}${bodyWithIcons}</div>`;
}

registerTemplate({
  id: 'timeline',
  name: '时间线',
  description: '左侧时间线节点，适合工作/项目经历',
  thumbnail: '<svg viewBox="0 0 120 80"><rect x="8" y="8" width="50" height="5" rx="1" fill="#1D9E75"/><rect x="8" y="16" width="35" height="3" rx="1" fill="#8A958F"/><circle cx="14" cy="32" r="4" fill="#1D9E75" stroke="#fff" stroke-width="1.5"/><rect x="12" y="36" width="2" height="18" fill="#E6F6F0"/><rect x="22" y="29" width="60" height="3" rx="1" fill="#15795B"/><rect x="22" y="35" width="50" height="2" rx="1" fill="#E6EBEA"/><circle cx="14" cy="60" r="4" fill="#1D9E75" stroke="#fff" stroke-width="1.5"/><rect x="22" y="57" width="55" height="3" rx="1" fill="#15795B"/></svg>',
  css,
  render,
  pageConfig: { padding: { top: 20, right: 20, bottom: 20, left: 20 } },
});
