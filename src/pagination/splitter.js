/* ==================== Block Splitter ==================== */
/* Splits a block-level element into fragments.
 *
 * Key insight: the FIRST fragment should target the remaining space
 * on the current page (firstH), while SUBSEQUENT fragments target
 * full page height (restH). This prevents wasting space at page bottoms.
 */

/**
 * @param {Element} el - the block element to split
 * @param {number} restH - full page available height
 * @param {Element} probe - hidden measurement container
 * @param {string} cls - class of parent .rv container
 * @param {string} sty - style of parent .rv container
 * @param {number} firstH - remaining space on current page (defaults to restH)
 * @returns {string[]} array of HTML strings
 */
export function splitBlock(el, restH, probe, cls, sty, firstH) {
  const target0 = firstH ?? restH;

  if (el.classList && el.classList.contains('r-section')) {
    return splitSection(el, target0, restH, probe, cls, sty);
  }

  const tag = el.tagName;
  switch (tag) {
    case 'UL':
    case 'OL':
      return splitList(el, target0, restH, probe, cls, sty);
    case 'TABLE':
      return splitTable(el, target0, restH, probe, cls, sty);
    case 'PRE':
      return splitPre(el, target0, restH, probe, cls, sty);
    case 'BLOCKQUOTE':
      return splitBlockquote(el, target0, restH, probe, cls, sty);
    case 'DIV':
    case 'SECTION':
      return splitContainer(el, target0, restH, probe, cls, sty);
    default:
      return [el.outerHTML];
  }
}

/** Measure pure content height (strip .rv padding to avoid double-counting). */
function measure(html, probe, cls, sty) {
  probe.innerHTML = `<div class="${cls}" style="${sty};padding:0!important;margin:0!important">${html}</div>`;
  const el = probe.firstElementChild;
  if (!el) return 0;
  return el.scrollHeight;
}

/* ---- Section splitter: keeps tag with first entry, splits at entry boundaries ---- */
function splitSection(section, firstH, restH, probe, cls, sty) {
  const children = [...section.children];
  if (children.length <= 1) return [section.outerHTML];

  const tagEl = children.find(c => c.classList && c.classList.contains('r-tag'));
  const tagHTML = tagEl ? tagEl.outerHTML : '';
  const bodyChildren = children.filter(c => c !== tagEl);

  if (bodyChildren.length === 0) return [section.outerHTML];

  const sectionCls = section.className;
  const frags = [];
  let buf = [];
  let isFirst = true;

  for (const child of bodyChildren) {
    buf.push(child);
    const prefix = isFirst ? tagHTML : '';
    const testHTML = `<div class="${sectionCls}">${prefix}${buf.map(c => c.outerHTML).join('')}</div>`;
    const target = isFirst ? firstH : restH;

    if (measure(testHTML, probe, cls, sty) > target && buf.length > 1) {
      buf.pop();
      const fragPrefix = isFirst ? tagHTML : '';
      frags.push(`<div class="${sectionCls}">${fragPrefix}${buf.map(c => c.outerHTML).join('')}</div>`);
      buf = [child];
      isFirst = false;
    }
  }
  if (buf.length) {
    const fragPrefix = isFirst ? tagHTML : '';
    frags.push(`<div class="${sectionCls}">${fragPrefix}${buf.map(c => c.outerHTML).join('')}</div>`);
  }
  return frags.length ? frags : [section.outerHTML];
}

/* ---- List splitter ---- */
function splitList(list, firstH, restH, probe, cls, sty) {
  const tag = list.tagName.toLowerCase();
  const items = [...list.children];
  const frags = [];
  let buf = [];
  let isFirst = true;

  for (const li of items) {
    buf.push(li);
    const testHTML = `<${tag}>${buf.map(i => i.outerHTML).join('')}</${tag}>`;
    const target = isFirst ? firstH : restH;

    if (measure(testHTML, probe, cls, sty) > target && buf.length > 1) {
      buf.pop();
      frags.push(`<${tag}>${buf.map(i => i.outerHTML).join('')}</${tag}>`);
      buf = [li];
      isFirst = false;
    }
  }
  if (buf.length) frags.push(`<${tag}>${buf.map(i => i.outerHTML).join('')}</${tag}>`);
  return frags.length ? frags : [list.outerHTML];
}

/* ---- Table splitter (repeats THEAD on each page) ---- */
function splitTable(table, firstH, restH, probe, cls, sty) {
  const thead = table.querySelector('thead');
  const theadHTML = thead ? thead.outerHTML : '';
  const tbody = table.querySelector('tbody') || table;
  const rows = [...tbody.children].filter(r => r.tagName !== 'THEAD');

  const frags = [];
  let buf = [];
  let isFirst = true;

  for (const tr of rows) {
    buf.push(tr);
    const testHTML = `<table>${theadHTML}<tbody>${buf.map(r => r.outerHTML).join('')}</tbody></table>`;
    const target = isFirst ? firstH : restH;

    if (measure(testHTML, probe, cls, sty) > target && buf.length > 1) {
      buf.pop();
      frags.push(`<table>${theadHTML}<tbody>${buf.map(r => r.outerHTML).join('')}</tbody></table>`);
      buf = [tr];
      isFirst = false;
    }
  }
  if (buf.length) frags.push(`<table>${theadHTML}<tbody>${buf.map(r => r.outerHTML).join('')}</tbody></table>`);
  return frags.length ? frags : [table.outerHTML];
}

/* ---- Code block splitter (splits by text lines) ---- */
function splitPre(pre, firstH, restH, probe, cls, sty) {
  const codeEl = pre.querySelector('code');
  const codeClass = codeEl ? codeEl.className : '';
  const text = codeEl ? codeEl.textContent : pre.textContent;
  const lines = text.split('\n');
  const frags = [];
  let buf = [];
  let isFirst = true;

  for (const line of lines) {
    buf.push(line);
    const testHTML = `<pre><code class="${codeClass}">${esc(buf.join('\n'))}</code></pre>`;
    const target = isFirst ? firstH : restH;

    if (measure(testHTML, probe, cls, sty) > target && buf.length > 1) {
      buf.pop();
      frags.push(`<pre><code class="${codeClass}">${esc(buf.join('\n'))}</code></pre>`);
      buf = [line];
      isFirst = false;
    }
  }
  if (buf.length) frags.push(`<pre><code class="${codeClass}">${esc(buf.join('\n'))}</code></pre>`);
  return frags.length ? frags : [pre.outerHTML];
}

/* ---- Blockquote splitter ---- */
function splitBlockquote(bq, firstH, restH, probe, cls, sty) {
  const children = [...bq.children];
  const frags = [];
  let buf = [];
  let isFirst = true;

  for (const child of children) {
    buf.push(child);
    const testHTML = `<blockquote>${buf.map(c => c.outerHTML).join('')}</blockquote>`;
    const target = isFirst ? firstH : restH;

    if (measure(testHTML, probe, cls, sty) > target && buf.length > 1) {
      buf.pop();
      frags.push(`<blockquote>${buf.map(c => c.outerHTML).join('')}</blockquote>`);
      buf = [child];
      isFirst = false;
    }
  }
  if (buf.length) frags.push(`<blockquote>${buf.map(c => c.outerHTML).join('')}</blockquote>`);
  return frags.length ? frags : [bq.outerHTML];
}

/* ---- Generic container splitter ---- */
function splitContainer(div, firstH, restH, probe, cls, sty) {
  const children = [...div.children];
  if (children.length <= 1) return [div.outerHTML];

  const frags = [];
  let buf = [];
  let isFirst = true;

  for (const child of children) {
    buf.push(child);
    const testHTML = `<div class="${div.className}">${buf.map(c => c.outerHTML).join('')}</div>`;
    const target = isFirst ? firstH : restH;

    if (measure(testHTML, probe, cls, sty) > target && buf.length > 1) {
      buf.pop();
      frags.push(`<div class="${div.className}">${buf.map(c => c.outerHTML).join('')}</div>`);
      buf = [child];
      isFirst = false;
    }
  }
  if (buf.length) frags.push(`<div class="${div.className}">${buf.map(c => c.outerHTML).join('')}</div>`);
  return frags.length ? frags : [div.outerHTML];
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
