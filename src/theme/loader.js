/* ==================== Local Theme Loader ==================== */
/* Loads a Typora theme folder, rewrites CSS resource paths to blob URLs. */

import { LOCAL_THEMES } from './presets.js';

export function loadLocalTheme(fileList) {
  const files = [...fileList];
  if (!files.length) return Promise.resolve(null);

  const map = {};
  files.forEach(f => { map[f.webkitRelativePath || f.name] = URL.createObjectURL(f); });

  const cssFiles = files.filter(f => f.name.toLowerCase().endsWith('.css'));
  if (!cssFiles.length) { alert('该文件夹未找到 .css 主题文件'); return Promise.resolve(null); }

  const cssFile = cssFiles[0];
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      let css = reader.result;
      const dir = (cssFile.webkitRelativePath || cssFile.name).replace(/[^/\\]+$/, '');
      css = css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (mtch, q, rel) => {
        if (/^(https?:|data:|blob:)/.test(rel)) return mtch;
        const full = resolvePath(dir, rel);
        return map[full] ? `url(${map[full]})` : mtch;
      });
      const key = 'local-' + Date.now();
      LOCAL_THEMES[key] = css;
      resolve(key);
    };
    reader.onerror = reject;
    reader.readAsText(cssFile);
  });
}

function resolvePath(base, rel) {
  const parts = (base + rel).split('/');
  const out = [];
  for (const p of parts) {
    if (p === '' || p === '.') continue;
    if (p === '..') out.pop();
    else out.push(p);
  }
  return out.join('/');
}

/** Get theme CSS by key (checks built-in first, then local). */
export function getThemeCSS(key, builtinThemes) {
  return builtinThemes[key]?.css || LOCAL_THEMES[key] || '';
}

/** List all themes for the picker UI. */
export function listThemes(builtinThemes) {
  const all = [];
  for (const [k, v] of Object.entries(builtinThemes)) {
    all.push({ key: k, name: v.name, desc: v.desc, isLocal: false });
  }
  for (const [k, css] of Object.entries(LOCAL_THEMES)) {
    all.push({ key: k, name: '本地主题', desc: '已加载的本地 Typora 主题', isLocal: true });
  }
  return all;
}
