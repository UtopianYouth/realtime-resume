/* ==================== Template: Colorblock ==================== */

import { registerTemplate } from './registry.js';
import { transformBody, contactHTML, photoHTML, esc } from './_shared.js';
import { insertH2Icons } from './h2-icons.js';

const css = `
/* Layout: padding uses --rv-content-padding for left/right */
.rv.colorblock{padding:12px var(--rv-content-padding,20px) 20px}
.rv.colorblock .r-header{display:flex;align-items:center;gap:18px;
  margin:-12px calc(var(--rv-content-padding,20px) * -1) 22px;padding:24px var(--rv-content-padding,20px);min-height:132px;position:relative;
  border-radius:0 0 12px 12px;overflow:hidden;
  box-shadow:0 2px 12px rgba(0,0,0,.04)}
.rv.colorblock .r-header .r-photo{flex:0 0 auto;width:96px;height:120px;border-radius:8px;order:2;
  box-shadow:0 4px 12px rgba(0,0,0,.08)}
.rv.colorblock .r-header .r-photo-empty{box-shadow:none}
.rv.colorblock .r-header-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px;order:1}
.rv.colorblock .r-header .r-name{font-size:26px;color:var(--rv-text-color);font-weight:700;
  letter-spacing:1px}
.rv.colorblock .r-header .r-title{font-size:13.5px;color:var(--rv-primary);font-weight:500}
.rv.colorblock .r-header .r-contact{color:var(--rv-text-color);opacity:.85;font-size:12.5px}

/* h2 = section tag with smart SVG icon */
.rv.colorblock h2{display:flex;align-items:center;gap:8px;box-sizing:border-box;width:100%;
  padding:8px 12px;margin:18px 0 12px;border-radius:7px;letter-spacing:2px;
  background:var(--rv-h2-bg, rgba(0,0,0,0.04));
  color:var(--rv-primary);border-left:3px solid var(--rv-primary);
  position:relative;overflow:hidden}
.rv.colorblock h2:first-of-type{margin-top:0}
.rv.colorblock h2 .h2-icon{width:16px;height:16px;flex:0 0 auto;stroke:var(--rv-primary);fill:none}

.rv.colorblock .r-entry-title{color:var(--rv-primary)}
`;

/* ---- Color helpers (no color-mix dependency) ---- */

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return {
    r: parseInt(h.substring(0, 2), 16),
    g: parseInt(h.substring(2, 4), 16),
    b: parseInt(h.substring(4, 6), 16),
  };
}

function rgba(hex, alpha) {
  const c = hexToRgb(hex);
  return `rgba(${c.r},${c.g},${c.b},${alpha})`;
}

/* Manual RGB blend: colorA * ratioA + colorB * ratioB */
function blendHex(hexA, hexB, ratioA) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const rB = 1 - ratioA;
  return `rgb(${Math.round(a.r * ratioA + b.r * rB)},${Math.round(a.g * ratioA + b.g * rB)},${Math.round(a.b * ratioA + b.b * rB)})`;
}

/* ---- Per-group texture style mapping ---- */
const STYLE_BY_GROUP = {
  '暖色系':       'aurora',
  '冷色系':       'circuit',
  '中性色系':     'wave',
  '莫兰迪色系':   'noise',
  '高对比度':     'mesh',
  '低饱和度':     'dotgrid',
  '深色模式':     'aurora',
};

/* ---- SVG texture generator ---- */
/* Generates a self-contained SVG data URI for the header background.
   This bypasses CSS gradient / color-mix parsing issues entirely —
   the browser treats it as a single raster image. */

function buildHeaderSVG(scheme) {
  const { primary, secondary, bg, accent } = scheme;
  const style = STYLE_BY_GROUP[scheme.group] || 'minimal';

  const W = 794, H = 200;
  const baseColor = blendHex(secondary, bg, 0.35);

  let defs = '';
  let body = '';

  /* Common glow layers (all styles) */
  const glowDefs = `
    <linearGradient id="diag" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${rgba(primary, 0.12)}"/>
      <stop offset="50%" stop-color="${rgba(secondary, 0.20)}"/>
      <stop offset="100%" stop-color="${rgba(primary, 0.06)}"/>
    </linearGradient>
    <radialGradient id="trGlow" cx="85%" cy="10%" r="60%">
      <stop offset="0%" stop-color="${rgba(primary, 0.20)}"/>
      <stop offset="60%" stop-color="${rgba(primary, 0)}"/>
    </radialGradient>
    <radialGradient id="blGlow" cx="10%" cy="95%" r="50%">
      <stop offset="0%" stop-color="${rgba(accent, 0.14)}"/>
      <stop offset="50%" stop-color="${rgba(accent, 0)}"/>
    </radialGradient>`;

  const glowBody = `
    <rect width="${W}" height="${H}" fill="url(#diag)"/>
    <rect width="${W}" height="${H}" fill="url(#trGlow)"/>
    <rect width="${W}" height="${H}" fill="url(#blGlow)"/>`;

  switch (style) {
    case 'aurora':
      defs = glowDefs + `
        <radialGradient id="aur1" cx="20%" cy="0%" r="80%">
          <stop offset="0%" stop-color="${rgba(primary, 0.16)}"/>
          <stop offset="50%" stop-color="${rgba(primary, 0)}"/>
        </radialGradient>
        <radialGradient id="aur2" cx="80%" cy="20%" r="60%">
          <stop offset="0%" stop-color="${rgba(accent, 0.12)}"/>
          <stop offset="50%" stop-color="${rgba(accent, 0)}"/>
        </radialGradient>
        <radialGradient id="aur3" cx="50%" cy="100%" r="70%">
          <stop offset="0%" stop-color="${rgba(secondary, 0.10)}"/>
          <stop offset="60%" stop-color="${rgba(secondary, 0)}"/>
        </radialGradient>`;
      body = glowBody + `
        <rect width="${W}" height="${H}" fill="url(#aur1)"/>
        <rect width="${W}" height="${H}" fill="url(#aur2)"/>
        <rect width="${W}" height="${H}" fill="url(#aur3)"/>`;
      break;

    case 'circuit':
      defs = glowDefs + `
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="${rgba(primary, 0.06)}" stroke-width="1"/>
        </pattern>`;
      body = glowBody + `
        <rect width="${W}" height="${H}" fill="url(#grid)"/>
        <circle cx="20" cy="20" r="2.5" fill="${rgba(primary, 0.35)}"/>
        <circle cx="160" cy="50" r="2.5" fill="${rgba(accent, 0.28)}"/>
        <circle cx="300" cy="25" r="2" fill="${rgba(primary, 0.22)}"/>
        <circle cx="440" cy="60" r="2.5" fill="${rgba(accent, 0.22)}"/>
        <circle cx="580" cy="30" r="2" fill="${rgba(primary, 0.28)}"/>
        <circle cx="720" cy="55" r="2.5" fill="${rgba(accent, 0.22)}"/>
        <circle cx="100" cy="160" r="2" fill="${rgba(primary, 0.2)}"/>
        <circle cx="380" cy="175" r="2.5" fill="${rgba(accent, 0.18)}"/>
        <circle cx="660" cy="165" r="2" fill="${rgba(primary, 0.22)}"/>`;
      break;

    case 'wave':
      defs = glowDefs + `
        <pattern id="wlines" width="100%" height="14" patternUnits="userSpaceOnUse">
          <line x1="0" y1="13" x2="${W}" y2="13" stroke="${rgba(primary, 0.06)}" stroke-width="1"/>
        </pattern>`;
      body = glowBody + `
        <rect width="${W}" height="${H}" fill="url(#wlines)"/>`;
      break;

    case 'noise':
      defs = glowDefs + `
        <pattern id="cross" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M 0 0 L 4 4" stroke="${rgba(primary, 0.04)}" stroke-width="0.6"/>
          <path d="M 4 0 L 0 4" stroke="${rgba(accent, 0.03)}" stroke-width="0.6"/>
        </pattern>`;
      body = glowBody + `
        <rect width="${W}" height="${H}" fill="url(#cross)"/>`;
      break;

    case 'mesh':
      defs = glowDefs + `
        <pattern id="mesh" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M 28 0 L 0 0 0 28" fill="none" stroke="${rgba(primary, 0.06)}" stroke-width="0.6"/>
        </pattern>`;
      body = glowBody + `
        <rect width="${W}" height="${H}" fill="url(#mesh)"/>
        <circle cx="${Math.round(W * 0.15)}" cy="60" r="1.8" fill="${rgba(primary, 0.35)}"/>
        <circle cx="${Math.round(W * 0.75)}" cy="40" r="1.8" fill="${rgba(accent, 0.28)}"/>
        <circle cx="${Math.round(W * 0.45)}" cy="130" r="1.2" fill="${rgba(primary, 0.25)}"/>
        <circle cx="${Math.round(W * 0.25)}" cy="170" r="1.8" fill="${rgba(primary, 0.28)}"/>
        <circle cx="${Math.round(W * 0.85)}" cy="150" r="1.5" fill="${rgba(accent, 0.22)}"/>
        <circle cx="${Math.round(W * 0.60)}" cy="80" r="1.2" fill="${rgba(primary, 0.2)}"/>`;
      break;

    case 'dotgrid':
      defs = glowDefs + `
        <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="1.2" fill="${rgba(primary, 0.18)}"/>
        </pattern>`;
      body = glowBody + `
        <rect width="${W}" height="${H}" fill="url(#dots)"/>`;
      break;

    case 'minimal':
    default:
      defs = glowDefs;
      body = glowBody;
      break;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" preserveAspectRatio="none"><defs>${defs}</defs><rect width="${W}" height="${H}" fill="${baseColor}"/>${body}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/* Build inline CSS for the .r-header element */
function buildHeaderStyle(scheme) {
  const dataURI = buildHeaderSVG(scheme);
  const baseColor = blendHex(scheme.secondary, scheme.bg, 0.35);
  return `background-color:${baseColor};background-image:url("${dataURI}");background-size:100% 100%;background-repeat:no-repeat;`;
}

function render(mdHTML, ctx) {
  const { personal, scheme: colorScheme } = ctx;
  const { name, subtitle, body } = transformBody(mdHTML);
  const displayName = name || personal.name || '姓名';
  const displaySubtitle = subtitle || personal.title || '';
  const headerBg = colorScheme ? buildHeaderStyle(colorScheme) : '';
  /* Compute h2 background color (no color-mix) */
  const h2Bg = colorScheme ? rgba(colorScheme.primary, 0.12) : 'rgba(0,0,0,0.04)';
  const header = `<div class="r-header" style="${headerBg}">
    ${photoHTML(personal)}
    <div class="r-header-info">
      <div class="r-name">${esc(displayName)}</div>
      <div class="r-title">${esc(displaySubtitle)}</div>
      ${contactHTML(personal)}
    </div></div>`;
  const bodyWithIcons = insertH2Icons(body);
  return `<div class="rv colorblock" style="--rv-h2-bg:${h2Bg}">${header}${bodyWithIcons}</div>`;
}

registerTemplate({
  id: 'colorblock',
  name: '色块标题',
  description: '顶部色块横幅，适合通用简历',
  thumbnail: '<svg viewBox="0 0 120 80"><rect x="0" y="0" width="120" height="28" rx="3" fill="#E6F6F0"/><rect x="8" y="8" width="14" height="14" rx="2" fill="#1D9E75"/><rect x="28" y="9" width="50" height="5" rx="1" fill="#15795B"/><rect x="28" y="18" width="35" height="3" rx="1" fill="#8A958F"/><rect x="8" y="36" width="60" height="4" rx="1" fill="#1D9E75"/><rect x="8" y="46" width="104" height="2" rx="1" fill="#E6EBEA"/><rect x="8" y="52" width="80" height="2" rx="1" fill="#E6EBEA"/><rect x="8" y="56" width="70" height="2" rx="1" fill="#E6EBEA"/></svg>',
  css,
  render,
  pageConfig: { padding: { top: 12, right: 20, bottom: 20, left: 20 } },
});
