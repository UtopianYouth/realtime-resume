/* ==================== Template Registry ==================== */
/* Templates register themselves here. The preview/pagination system
   looks up the active template by id. */

const _templates = {};

/** Register a template plugin. */
export function registerTemplate(tpl) {
  if (!tpl.id) throw new Error('Template must have an id');
  _templates[tpl.id] = tpl;
}

/** Get a registered template by id. */
export function getTemplate(id) {
  return _templates[id] || _templates['colorblock'];
}

/** List all registered templates. */
export function listTemplates() {
  return Object.values(_templates);
}
