/* ==================== Pagination Scheduler ==================== */
/* 
 * Works directly on the rendered .rv DOM. No intermediate transformations.
 * 
 * - All direct children of .rv are treated as blocks (h2, .r-entry-head, p, ul, ...).
 * - <ul>/<ol> are splittable at <li> boundaries when they don't fit.
 * - Everything else is atomic — fits or goes to next page.
 */

import { A4, DEFAULT_PADDING, PAGE_NUM_RESERVE } from './units.js';

export async function paginate(doc, rvEl, pageConfig = {}) {
  if (doc.fonts) {
    try { await doc.fonts.ready; } catch (_) {}
  }
  await waitForImages(rvEl);

  const padding = { ...DEFAULT_PADDING, ...(pageConfig.padding || {}) };
  const pageW = A4.width;
  const pageH = A4.height;
  const availH = pageH - padding.top - padding.bottom - PAGE_NUM_RESERVE;

  const cls = rvEl.className || '';
  const sty = rvEl.getAttribute('style') || '';

  const probe = doc.createElement('div');
  probe.style.cssText = `position:absolute;left:-99999px;top:0;width:${pageW}px;pointer-events:none;`;
  doc.body.appendChild(probe);

  function measure(html) {
    probe.innerHTML = `<div class="${cls}" style="${sty}">${html}</div>`;
    const el = probe.firstElementChild;
    if (!el) return 0;
    const cs = doc.defaultView.getComputedStyle(el);
    return el.scrollHeight - (parseFloat(cs.paddingTop) || 0) - (parseFloat(cs.paddingBottom) || 0);
  }

  // Collect all direct children of .rv as blocks
  const blocks = [];
  for (const child of rvEl.children) {
    if (child.nodeType !== 1) continue;
    addBlock(blocks, child);
  }

  // Greedily fill pages
  const pages = [];
  let pageHTML = '';

  for (const block of blocks) {
    if (block.kind === 'list' && block.items.length > 1) {
      const listHTML = `<${block.tag}${block.attrs}>${block.items.join('')}</${block.tag}>`;

      if (measure(pageHTML + listHTML) <= availH) {
        pageHTML += listHTML;
        continue;
      }

      // Split
      const result = splitList(block, pageHTML, availH, measure);
      if (result.split) {
        pageHTML += result.firstFragment;
        for (const frag of result.restFragments) {
          if (pageHTML) pages.push(pageHTML);
          pageHTML = frag;
        }
        continue;
      }
    }

    // Atomic block
    const blockHTML = block.html || `<${block.tag}${block.attrs}>${block.items.join('')}</${block.tag}>`;
    if (measure(pageHTML + blockHTML) <= availH) {
      pageHTML += blockHTML;
    } else {
      if (pageHTML) pages.push(pageHTML);
      pageHTML = blockHTML;
    }
  }

  if (pageHTML) pages.push(pageHTML);
  probe.remove();
  if (pages.length === 0) pages.push('');
  return { pages, pageW, pageH };
}

function addBlock(blocks, el) {
  const tag = el.tagName;
  if (tag === 'UL' || tag === 'OL') {
    const items = [...el.children]
      .filter(li => li.nodeType === 1)
      .map(li => li.outerHTML);
    const attrs = [];
    for (const a of el.attributes) {
      if (a.name !== 'style') attrs.push(`${a.name}="${a.value}"`);
    }
    blocks.push({
      kind: 'list',
      tag: tag.toLowerCase(),
      attrs: attrs.length ? ' ' + attrs.join(' ') : '',
      items,
    });
  } else {
    blocks.push({ kind: 'block', html: el.outerHTML });
  }
}

function splitList(block, pageHTML, availH, measure) {
  const { tag, attrs, items } = block;

  // Fill current page
  const firstBuf = [];
  for (const liHTML of items) {
    firstBuf.push(liHTML);
    const listHTML = `<${tag}${attrs}>${firstBuf.join('')}</${tag}>`;
    if (measure(pageHTML + listHTML) > availH) {
      firstBuf.pop();
      break;
    }
  }
  if (firstBuf.length === 0) return { split: false };

  const firstFragment = `<${tag}${attrs}>${firstBuf.join('')}</${tag}>`;

  // Remaining items fill full pages
  const restItems = items.slice(firstBuf.length);
  const restFragments = [];
  let restBuf = [];

  for (const liHTML of restItems) {
    restBuf.push(liHTML);
    const listHTML = `<${tag}${attrs}>${restBuf.join('')}</${tag}>`;
    if (measure(listHTML) > availH && restBuf.length > 1) {
      restBuf.pop();
      restFragments.push(`<${tag}${attrs}>${restBuf.join('')}</${tag}>`);
      restBuf = [liHTML];
    }
  }
  if (restBuf.length > 0) {
    restFragments.push(`<${tag}${attrs}>${restBuf.join('')}</${tag}>`);
  }

  return { split: true, firstFragment, restFragments };
}

function waitForImages(container) {
  const imgs = [...container.querySelectorAll('img')];
  if (!imgs.length) return Promise.resolve();
  return Promise.all(imgs.map(img => {
    if (img.complete) return Promise.resolve();
    return new Promise(resolve => {
      img.addEventListener('load', resolve, { once: true });
      img.addEventListener('error', resolve, { once: true });
    });
  }));
}
