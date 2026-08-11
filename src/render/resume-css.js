/* ==================== Resume Base CSS ==================== */
/* Layer 1: Layout foundation + typography variables.
   Theme (Layer 2) overrides --rv-* variables.
   Template (Layer 3) only controls structure (header, h2 form, entry-head). */

export const RESUME_BASE_CSS = `
.rv{
  /* Typography variables — set by user typography panel */
  --rv-font-family: -apple-system,'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif;
  --rv-font-size: 15px;
  --rv-line-height: 1.8;
  --rv-letter-spacing: 0.3px;
  --rv-p-spacing: 8px;
  --rv-li-spacing: 4px;
  --rv-text-align: justify;
  --rv-content-padding: 20px;
  /* Color variables — set by color scheme */
  --rv-primary: #1B4D7E;
  --rv-secondary: #4A90C2;
  --rv-bg: #F0F5F9;
  --rv-text-color: #1A2B3A;
  --rv-accent: #5BA3D0;
  --rv-code-bg: rgba(175,184,193,.2);
  --rv-pre-bg: #f6f8fa;
  --rv-link-color: var(--rv-primary);
  --rv-border-color: #d0d7de;
  --rv-th-bg: #f6f8fa;

  box-sizing:border-box;
  background:var(--rv-bg)!important;
  color:var(--rv-text-color);
  margin:0;
  font-family:var(--rv-font-family);
  font-size:var(--rv-font-size);
  line-height:var(--rv-line-height);
  letter-spacing:var(--rv-letter-spacing);
  text-align:var(--rv-text-align);
  word-break:break-word;
}
.rv *{box-sizing:border-box}

/* Photo */
.r-photo{background-size:cover;background-position:center;background-repeat:no-repeat;
  border-radius:7px;background-color:#e8ede9;display:block}
.r-photo-empty{background:repeating-linear-gradient(45deg,#eef1f0,#eef1f0 8px,#e4e9e7 8px,#e4e9e7 16px)}

/* Header structure (styled by template) */
.r-name{font-size:30px;font-weight:700;color:var(--rv-text-color);letter-spacing:1px}
.r-title{font-size:14px;font-weight:600;color:var(--rv-primary);margin-top:2px}
.r-contact{margin-top:8px;font-size:12.5px;color:var(--rv-text-color);opacity:.7}
.r-contact .ci{display:inline-flex;align-items:center;gap:3px}
.r-contact .ci svg{width:13px;height:13px;opacity:.7}
.r-contact .csep{margin:0 5px;color:var(--rv-border-color)}

/* Entry head structure (styled by template) */
.r-entry-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;
  margin-bottom:4px}
.r-entry-title{font-weight:600;font-size:14px;color:var(--rv-text-color)}
.r-entry-time{margin-left:auto;color:#999999;font-weight:600;font-size:14px;white-space:nowrap}

/* Content elements — all content text aligns at 18px from rv left edge.
   rv has padding-left:20px (colorblock), so child boxes start at 20px.
   p/entry-head: padding-left:0 (text at box left = 20px ≈ 18px measured).
   ul/ol: padding:0. li: padding-left:14px (for bullet), padding-right:0.
   Bullet ::before absolute at left:0 of li (= ul left = rv content left). */
.rv p,.r-entry-head{padding-left:0;padding-right:0}
.rv p{margin:0 0 var(--rv-p-spacing)}
.rv ul,.rv ol{margin:6px 0;padding:0;list-style:none}
.rv ul li,.rv ol li{display:list-item;list-style:none;list-style-position:inside;
  position:relative;padding-left:14px;padding-right:0;margin:0 0 var(--rv-li-spacing)}
.rv ul li:last-child,.rv ol li:last-child{margin-bottom:0}
.rv ul li::marker,.rv ol li::marker{content:''}
.rv ul li::before{content:'';position:absolute;left:0;top:.55em;width:8px;height:8px;
  border-radius:50%;background:var(--rv-primary)}
.rv ol{counter-reset:ol-item}
.rv ol li::before{counter-increment:ol-item;content:counter(ol-item) '.';
  position:absolute;left:0;top:0;font-weight:600;color:var(--rv-primary)}

.rv h1{font-size:1.5em;font-weight:700;margin:.6em 0 .3em}
.rv h2{font-size:1.2em;font-weight:600;margin:.6em 0 .3em}
.rv h3{font-size:1.1em;font-weight:600;margin:.5em 0 .25em}
.rv h4{font-size:1em;font-weight:600;margin:.4em 0 .2em}
.rv h5,.rv h6{font-weight:600;margin:.3em 0 .15em}

.rv code{background:var(--rv-code-bg);color:var(--rv-code-text);
  border-radius:4px;padding:.2em .4em;font-family:ui-monospace,'SF Mono',monospace;font-size:.88em}
.rv pre{background:var(--rv-pre-bg);padding:12px 14px;border-radius:6px;overflow:auto;margin:8px 0}
.rv pre code{background:none;padding:0;font-size:.9em}
.rv blockquote{color:#6a737d;border-left:.3em solid var(--rv-border-color);padding:0 1em;margin:.8em 0}
.rv a{color:var(--rv-link-color);text-decoration:none}
.rv a:hover{text-decoration:underline}
.rv table{border-collapse:collapse;width:100%;margin:8px 0;font-size:.9em}
.rv th,.rv td{border:1px solid var(--rv-border-color);padding:6px 10px;text-align:left}
.rv th{background:var(--rv-th-bg);font-weight:600}
.rv hr{border:none;border-top:1px solid var(--rv-border-color);margin:12px 0}
.rv img{max-width:100%;height:auto;border-radius:4px;object-fit:contain}

/* Inline HTML styling (font, u, ins, kbd) */
.rv font{font-size:inherit}
.rv u{text-decoration:underline}
.rv ins{text-decoration:underline}
.rv kbd{background:var(--rv-th-bg);border:1px solid var(--rv-border-color);
  border-radius:4px;padding:.1em .4em;font-family:ui-monospace,'SF Mono',monospace;font-size:.85em}
.rv mark{background:#fff3a0;padding:.1em .2em;border-radius:2px}

/* ===== A4 Multi-page Preview Layout ===== */
.a4-spread{display:flex;flex-direction:column;align-items:center;padding:24px 0}
.a4-page{position:relative;overflow:hidden;
  box-shadow:0 2px 14px rgba(0,0,0,.10);border-radius:2px;margin-bottom:36px}
.a4-content{width:100%;height:100%}
.a4-content>.rv{width:100%;height:100%}
.a4-page-num{position:absolute;right:10px;bottom:6px;color:#bbb;font-size:11px;
  font-family:sans-serif;pointer-events:none}

/* ===== Print / PDF Export ===== */
@media print{
  html,body{margin:0!important;padding:0!important;background:#fff!important}
  @page{size:A4;margin:0}
  .a4-spread{padding:0!important;transform:none!important;margin:0!important}
  .a4-page{
    width:794px!important;height:1123px!important;
    overflow:hidden!important;
    box-shadow:none!important;border-radius:0!important;margin:0!important;
    page-break-after:always;break-after:page}
  .a4-page:last-child{page-break-after:auto;break-after:auto}
  .a4-page-num{display:none!important}
  .rv{box-shadow:none!important;margin:0!important;border-radius:0!important}
  .r-header,.rv pre,.rv code,.rv th,.rv h2,.rv kbd,.rv mark{
    print-color-adjust:exact;-webkit-print-color-adjust:exact}
}
`;