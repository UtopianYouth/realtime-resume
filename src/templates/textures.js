/* ==================== Color Scheme Background Textures ==================== */
/* Each color scheme has a unique same-tone tech background.
   Backgrounds use CSS gradients, noise, grid lines, particles
   — all derived from the scheme's primary/secondary/bg colors. */

/* Helper: convert hex to rgba string for CSS */
function hexToRgba(hex, alpha) {
  const h = hex.replace('#', '');
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

/* Background texture generator.
   Each texture is a layered CSS background:
   - Base linear gradient (light → lighter)
   - Diagonal grid lines (subtle)
   - Radial highlight (top-right glow)
   - Optional particle dots
*/
function buildTexture(colors, style) {
  const { primary, secondary, bg, accent } = colors;
  const primaryRgba = (a) => hexToRgba(primary, a);
  const accentRgba = (a) => hexToRgba(accent, a);
  const secondaryRgba = (a) => hexToRgba(secondary, a);

  const layers = [];

  // Base: soft diagonal gradient
  layers.push(`linear-gradient(135deg, ${bg} 0%, ${secondaryRgba(0.3)} 50%, ${primaryRgba(0.1)} 100%)`);

  // Top-right radial highlight
  layers.push(`radial-gradient(ellipse at top right, ${primaryRgba(0.18)} 0%, transparent 60%)`);

  // Bottom-left subtle glow
  layers.push(`radial-gradient(circle at bottom left, ${accentRgba(0.12)} 0%, transparent 50%)`);

  switch (style) {
    case 'mesh':
      // Diagonal mesh grid + scattered particles
      layers.push(`
        repeating-linear-gradient(45deg, transparent, transparent 28px, ${primaryRgba(0.06)} 28px, ${primaryRgba(0.06)} 29px),
        repeating-linear-gradient(-45deg, transparent, transparent 28px, ${primaryRgba(0.04)} 28px, ${primaryRgba(0.04)} 29px)
      `);
      layers.push(`radial-gradient(circle 1.5px at 15% 30%, ${primaryRgba(0.25)} 100%, transparent 100%),
                    radial-gradient(circle 1.5px at 75% 20%, ${accentRgba(0.2)} 100%, transparent 100%),
                    radial-gradient(circle 1px at 45% 65%, ${primaryRgba(0.18)} 100%, transparent 100%),
                    radial-gradient(circle 1px at 85% 75%, ${accentRgba(0.15)} 100%, transparent 100%),
                    radial-gradient(circle 1.5px at 25% 85%, ${primaryRgba(0.2)} 100%, transparent 100%)`);
      break;

    case 'circuit':
      // Circuit-board horizontal + vertical lines
      layers.push(`
        repeating-linear-gradient(90deg, transparent, transparent 40px, ${primaryRgba(0.05)} 40px, ${primaryRgba(0.05)} 41px),
        repeating-linear-gradient(0deg, transparent, transparent 40px, ${primaryRgba(0.04)} 40px, ${primaryRgba(0.04)} 41px)
      `);
      // Circuit nodes
      layers.push(`radial-gradient(circle 2px at 10px 10px, ${primaryRgba(0.3)} 100%, transparent 100%),
                    radial-gradient(circle 2px at 80px 30px, ${accentRgba(0.25)} 100%, transparent 100%),
                    radial-gradient(circle 1.5px at 150px 15px, ${primaryRgba(0.2)} 100%, transparent 100%)`);
      break;

    case 'wave':
      // Horizontal wave lines
      layers.push(`
        repeating-linear-gradient(0deg, transparent, transparent 12px, ${primaryRgba(0.04)} 12px, ${primaryRgba(0.04)} 13px)
      `);
      break;

    case 'dotgrid':
      // Dot grid
      layers.push(`
        radial-gradient(circle 1px at 50% 50%, ${primaryRgba(0.15)} 100%, transparent 100%)
      `);
      layers.push(`background-size: 16px 16px`);
      break;

    case 'aurora':
      // Aurora-like multi-layer radial gradients
      layers.push(`radial-gradient(ellipse 80% 50% at 20% 0%, ${primaryRgba(0.15)} 0%, transparent 50%),
                    radial-gradient(ellipse 60% 40% at 80% 20%, ${accentRgba(0.12)} 0%, transparent 50%),
                    radial-gradient(ellipse 70% 50% at 50% 100%, ${secondaryRgba(0.1)} 0%, transparent 60%)`);
      break;

    case 'noise':
      // Film grain noise + light gradient
      layers.push(`
        repeating-linear-gradient(45deg, ${primaryRgba(0.03)} 0, ${primaryRgba(0.03)} 1px, transparent 1px, transparent 3px),
        repeating-linear-gradient(-45deg, ${accentRgba(0.02)} 0, ${accentRgba(0.02)} 1px, transparent 1px, transparent 3px)
      `);
      break;

    case 'minimal':
      // Clean — just the base gradient
      break;
  }

  return layers.join(',\n    ');
}

/* Map color scheme to texture style.
   Each group gets a distinctive tech aesthetic. */
const STYLE_MAP = {
  '暖色系':       'aurora',     // aurora — soft, warm glow
  '冷色系':       'circuit',    // circuit — tech grid nodes
  '中性色系':     'wave',       // wave — minimal horizontal lines
  '莫兰迪色系':   'noise',      // noise — film grain, artistic
  '高对比度':     'mesh',       // mesh — diagonal grid + particles
  '低饱和度':     'dotgrid',    // dotgrid — subtle dot pattern
  '深色模式':     'aurora',     // aurora — glowing dark
};

/* Public API: get background CSS for a color scheme */
export function getTextureCSS(scheme) {
  const style = STYLE_MAP[scheme.group] || 'minimal';
  const layers = buildTexture(scheme, style);
  return layers;
}
