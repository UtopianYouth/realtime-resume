/* ==================== PDF Export ==================== */
/* Native print → "Save as PDF".
   The preview iframe already contains paginated .a4-page elements
   at exact A4 dimensions (794×1123px). The @media print CSS in
   resume-css.js keeps these dimensions fixed, so each printed
   page is an exact A4 canvas — true WYSIWYG. */

import { renderPreview } from '../render/preview.js';

let exporting = false;

export async function exportPDF() {
  if (exporting) return;
  exporting = true;

  const btn = document.getElementById('pdfBtn');
  const origHTML = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = '导出中…';

  try {
    // Re-render to ensure pagination is fresh
    await renderPreview();

    const iframe = document.getElementById('pv');
    const doc = iframe.contentDocument;
    if (!doc) throw new Error('预览未就绪');

    const pageEls = doc.querySelectorAll('.a4-page');
    if (!pageEls.length) throw new Error('未找到分页内容');

    // Remove any inline transform on the spread (set by fitPreview for on-screen scaling)
    const spread = doc.getElementById('a4spread');
    if (spread) {
      spread.style.transform = 'none';
    }

    // Wait a tick for layout to settle
    await new Promise(r => setTimeout(r, 200));

    // Print the iframe content — the @media print CSS handles page breaks
    iframe.contentWindow.focus();
    iframe.contentWindow.print();

    // Restore preview scaling after print dialog
    setTimeout(() => {
      if (spread) {
        // fitPreview will be called by the resize listener,
        // but let's trigger it explicitly
        const iframe2 = document.getElementById('pv');
        if (iframe2) {
          const ev = new Event('resize');
          window.dispatchEvent(ev);
        }
      }
    }, 1000);
  } catch (e) {
    console.error('PDF export error:', e);
    alert('PDF 导出失败：' + (e.message || e));
  } finally {
    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = origHTML;
      exporting = false;
    }, 1000);
  }
}
