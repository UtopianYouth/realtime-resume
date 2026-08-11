/* ==================== Template Picker ==================== */

import { state } from '../state.js';
import { listTemplates } from '../templates/registry.js';
import { schedulePreview } from '../render/preview.js';
import { saveDraft } from '../store.js';

export function initTemplatePicker() {
  document.getElementById('tplGrid').addEventListener('click', e => {
    const o = e.target.closest('.tpl-opt');
    if (!o) return;
    state.templateId = o.dataset.tpl;
    refreshTemplatePicker();
    schedulePreview();
    saveDraft();
  });
}

export function refreshTemplatePicker() {
  const templates = listTemplates();
  let h = '';
  for (const tpl of templates) {
    h += `<div class="tpl-opt ${state.templateId === tpl.id ? 'active' : ''}" data-tpl="${tpl.id}">
      <div class="tpl-thumb">${tpl.thumbnail}</div>
      <div class="tpl-info">
        <div class="tn">${tpl.name}</div>
        <div class="td">${tpl.description}</div>
      </div>
    </div>`;
  }
  document.getElementById('tplGrid').innerHTML = h;
}
