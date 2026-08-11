/* ==================== Markdown Renderer ==================== */
/* marked → HTML, then DOMPurify sanitizes for XSS safety.
   Supports inline HTML tags like <font color="red">, <u>, <ins>, <kbd>. */

import { marked } from 'marked';
import DOMPurify from 'dompurify';

marked.setOptions({
  breaks: true,
  gfm: true,
  headerIds: false,
  mangle: false,
});

const PURIFY_CONFIG = {
  ALLOWED_TAGS: [
    'h1','h2','h3','h4','h5','h6',
    'p','br','hr','blockquote','pre','code',
    'ul','ol','li','dl','dt','dd',
    'table','thead','tbody','tr','th','td',
    'a','img','strong','em','del','s','mark',
    'span','div','sub','sup','details','summary',
    // Inline HTML for rich text styling
    'font','u','ins','kbd','abbr','small','tt','var','samp',
  ],
  ALLOWED_ATTR: [
    'href','src','alt','title','class','style','colspan','rowspan','target','rel',
    // Font / styling attributes
    'color','face','size','align','width','height',
    'datetime','cite',
  ],
  ALLOW_DATA_ATTR: false,
  FORBID_TAGS: ['script','iframe','object','embed','form','input','button','style','link','meta'],
  FORBID_ATTR: ['onerror','onload','onclick','onmouseover','onfocus','onblur','onchange','onsubmit'],
};

/** Render Markdown string to sanitized HTML string. */
export function renderMarkdown(md) {
  if (!md) return '';
  const raw = marked.parse(md);
  return DOMPurify.sanitize(raw, PURIFY_CONFIG);
}
