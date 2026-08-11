/* ==================== Template Shared Helpers ==================== */

import { icon, CONTACT_ICONS } from '../icons.js';

function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escAttr(s) { return esc(s).replace(/"/g, '&quot;'); }

/**
 * Transform rendered Markdown HTML into a clean body for templates.
 * 
 * - H1 → extracted as name
 * - First P → extracted as subtitle
 * - H3 + next-P(if date-like) → wrapped in <div class="r-entry-head"> with title + time
 * - H3 without date-P → just gets class "r-entry-head"
 * - Everything else (h2, p, ul, ol, table, pre, blockquote, ...) passes through
 *
 * Output body is a flat list of elements — no r-section wrapper, no r-md wrapper.
 * The paginator sees these as siblings and flows them freely.
 */
export function transformBody(mdHTML) {
  const doc = new DOMParser().parseFromString(`<div id="_b">${mdHTML}</div>`, 'text/html');
  const root = doc.getElementById('_b');
  if (!root) return { name: '', subtitle: '', body: '' };

  // Extract H1 (name)
  const h1 = root.querySelector(':scope > h1');
  let name = '';
  if (h1) {
    name = h1.textContent.trim();
    h1.remove();
  }

  // Extract first P (subtitle) if it's a direct child
  const firstP = root.querySelector(':scope > p');
  let subtitle = '';
  if (firstP) {
    subtitle = firstP.textContent.trim();
    firstP.remove();
  }

  // Transform H3/H4 + next-P(if date) into entry heads
  root.querySelectorAll(':scope > h3, :scope > h4').forEach(h => {
    const next = h.nextElementSibling;
    if (next && next.tagName === 'P' && isDateLike(next.textContent)) {
      const head = doc.createElement('div');
      head.className = 'r-entry-head';
      const title = doc.createElement('span');
      title.className = 'r-entry-title';
      title.textContent = h.textContent.trim();
      const time = doc.createElement('span');
      time.className = 'r-entry-time';
      time.textContent = next.textContent.trim();
      head.appendChild(title);
      head.appendChild(time);
      h.replaceWith(head);
      next.remove();
    } else {
      h.classList.add('r-entry-head');
    }
  });

  return { name, subtitle, body: root.innerHTML };
}

function isDateLike(text) {
  const t = text.trim();
  if (t.length > 40) return false;
  return /\d{4}|\d{2}\.\s?\d{2}|至今|现在|present|current/i.test(t);
}

/** Render contact items HTML. */
export function contactHTML(personal) {
  const parts = [];
  for (const [key, c] of Object.entries(personal.contacts)) {
    if (!c.visible || !c.value) continue;
    const ic = CONTACT_ICONS[key] || '';
    parts.push(`<span class="ci">${ic ? icon(ic) : ''}<span class="cv">${esc(c.value)}</span></span>`);
  }
  return parts.length ? `<div class="r-contact">${parts.join('<span class="csep">·</span>')}</div>` : '';
}

/** Render photo block. */
export function photoHTML(personal) {
  return personal.photo
    ? `<div class="r-photo" style="background-image:url(${escAttr(personal.photo)})"></div>`
    : `<div class="r-photo r-photo-empty"></div>`;
}

export { esc, escAttr };
