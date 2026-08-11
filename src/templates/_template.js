/* ==================== Template Skeleton ==================== */
/* Copy this file to create a new template.
   Fill in the fields and register it. */

import { registerTemplate } from './registry.js';
import { parseResume, sectionsHTML, contactHTML, photoHTML, esc } from './_shared.js';

const css = `
/* Add template-specific CSS here */
.rv.mytemplate{padding:36px 40px}
`;

function render(parsed, ctx) {
  const { personal } = ctx;
  const name = parsed.name || personal.name || '姓名';
  const subtitle = parsed.subtitle || personal.title || '';
  const header = `<div class="r-header">
    <div class="r-name">${esc(name)}</div>
    <div class="r-title">${esc(subtitle)}</div>
    ${contactHTML(personal)}
  </div>`;
  return `<div class="rv mytemplate">${header}${sectionsHTML(parsed)}</div>`;
}

registerTemplate({
  id: 'mytemplate',           // unique id
  name: 'My Template',         // display name
  description: 'Description',  // short description
  thumbnail: '<svg viewBox="0 0 120 80"></svg>',
  css,
  render,
  pageConfig: {
    padding: { top: 36, right: 40, bottom: 36, left: 40 },
    allowSplit: ['UL','OL','TABLE','PRE','BLOCKQUOTE','P','DIV'],
  },
});
