/* ==================== A4 Page Units ==================== */

// A4 at 96 DPI (CSS pixels)
export const A4 = {
  width: 794,    // 210mm @ 96dpi
  height: 1123,  // 297mm @ 96dpi
};

// Default page padding (px) — overridable per template via pageConfig
export const DEFAULT_PADDING = { top: 36, right: 40, bottom: 36, left: 40 };

// Visual gap between pages in preview
export const PAGE_GAP = 36;

// Bottom reserved space for page number (0 = template padding handles it)
export const PAGE_NUM_RESERVE = 0;

/** Compute available content height for a single A4 page. */
export function getAvailableHeight(padding = DEFAULT_PADDING) {
  return A4.height - padding.top - padding.bottom - PAGE_NUM_RESERVE;
}

/** Compute available content width. */
export function getAvailableWidth(padding = DEFAULT_PADDING) {
  return A4.width - padding.left - padding.right;
}

/** A4 aspect ratio (height / width). */
export const A4_RATIO = A4.height / A4.width;
