/* ==================== Built-in Fonts ==================== */
/* Loads font files as Blob URLs and generates @font-face CSS.
   Blob URLs work in iframe srcdoc (base64 would bloat CSS). */

const FONT_FILES = [
  { family: "'JetBrains Mono'", weight: 400, file: '/vendor/fonts/JetBrainsMono-Regular.woff2', format: 'woff2' },
  { family: "'JetBrains Mono'", weight: 700, file: '/vendor/fonts/JetBrainsMono-Bold.woff2', format: 'woff2' },
  { family: "'Noto Sans SC'",   weight: 400, file: '/vendor/fonts/NotoSansSC-Regular.woff2', format: 'woff2' },
  { family: "'Fira Code'",       weight: 400, file: '/vendor/fonts/FiraCode-Regular.woff2', format: 'woff2' },
];

let cachedCSS = null;
let loadingPromise = null;

/** Load all built-in fonts and return @font-face CSS with Blob URLs. */
export async function loadFontCSS() {
  if (cachedCSS) return cachedCSS;
  if (loadingPromise) return loadingPromise;

  loadingPromise = (async () => {
    const parts = [];
    for (const f of FONT_FILES) {
      try {
        const resp = await fetch(f.file);
        if (!resp.ok) continue;
        const blob = await resp.blob();
        const url = URL.createObjectURL(blob);
        parts.push(`@font-face{font-family:${f.family};src:url(${url}) format('${f.format}');font-weight:${f.weight};font-style:normal;font-display:swap}`);
      } catch (e) {
        console.warn('Failed to load font:', f.file, e);
      }
    }
    cachedCSS = parts.join('\n');
    return cachedCSS;
  })();

  return loadingPromise;
}

/** Check if fonts are loaded. */
export function fontsLoaded() {
  return cachedCSS !== null;
}
