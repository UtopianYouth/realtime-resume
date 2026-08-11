/* ==================== Personal Info Form ==================== */

import { state } from '../state.js';
import { schedulePreview } from '../render/preview.js';
import { saveDraft } from '../store.js';
import { CONTACT_DEFS } from '../theme/presets.js';

function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escAttr(s) { return esc(s).replace(/"/g, '&quot;'); }

export function renderInfoForm() {
  const form = document.getElementById('infoForm');
  if (!form) return;
  const p = state.personal;

  let h = '';
  h += `<div class="row2">
    <div class="field"><label>姓名</label>
      <input class="inp" data-kind="pname" value="${escAttr(p.name)}"></div>
    <div class="field"><label>求职意向 / 头衔</label>
      <input class="inp" data-kind="ptitle" value="${escAttr(p.title)}"></div>
  </div>`;

  h += `<div class="field"><label>照片</label>
    <div class="photo-zone">
      <div class="photo-box" id="photoBox">${p.photo ? `<img src="${escAttr(p.photo)}">` : '上传<br>照片'}</div>
      <div class="photo-actions">
        <button class="mini-btn" data-kind="photo-up">上传照片</button>
        <button class="mini-btn" data-kind="photo-del">移除</button>
        <input type="file" accept="image/*" data-kind="photo-file" hidden>
      </div>
    </div></div>`;

  h += `<div class="field"><label>联系方式（勾选显示）</label><div class="contact-grid">`;
  for (const d of CONTACT_DEFS) {
    const c = p.contacts[d.key] || { value: '', visible: false };
    h += `<div class="contact-item">
      <div class="cl"><span>${d.label}</span>
        <input type="checkbox" data-kind="cvis" data-ck="${d.key}" ${c.visible ? 'checked' : ''}></div>
      <input class="inp" data-kind="cval" data-ck="${d.key}" value="${escAttr(c.value)}" placeholder="${d.label}">
    </div>`;
  }
  h += `</div></div>`;

  form.innerHTML = h;
}

export function initInfoForm() {
  renderInfoForm();

  const form = document.getElementById('infoForm');

  form.addEventListener('input', e => {
    const t = e.target;
    const d = t.dataset;
    if (!d.kind) return;
    if (d.kind === 'pname') { state.personal.name = t.value; schedulePreview(); saveDraft(); }
    else if (d.kind === 'ptitle') { state.personal.title = t.value; schedulePreview(); saveDraft(); }
    else if (d.kind === 'cval') { state.personal.contacts[d.ck].value = t.value; schedulePreview(); saveDraft(); }
  });

  form.addEventListener('change', e => {
    const t = e.target;
    const d = t.dataset;
    if (!d.kind) return;
    if (d.kind === 'cvis') { state.personal.contacts[d.ck].visible = t.checked; schedulePreview(); saveDraft(); }
    else if (d.kind === 'photo-file' && t.files[0]) { loadPhoto(t.files[0]); }
  });

  form.addEventListener('click', e => {
    const b = e.target.closest('[data-kind]');
    if (!b) return;
    const d = b.dataset;
    if (d.kind === 'photo-up') {
      b.parentElement.querySelector('[data-kind=photo-file]').click();
    } else if (d.kind === 'photo-del') {
      state.personal.photo = '';
      renderInfoForm();
      schedulePreview();
      saveDraft();
    }
  });
}

function loadPhoto(file) {
  const fr = new FileReader();
  fr.onload = () => {
    state.personal.photo = fr.result;
    const box = document.getElementById('photoBox');
    if (box) box.innerHTML = `<img src="${fr.result}">`;
    schedulePreview();
    saveDraft();
  };
  fr.readAsDataURL(file);
}
