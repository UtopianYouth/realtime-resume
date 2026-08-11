/* ==================== Toolbar & Modals ==================== */

import { state } from '../state.js';
import { schedulePreview } from '../render/preview.js';
import { saveHTML, loadHTML, saveDraft } from '../store.js';
import { exportPDF } from '../export/pdf.js';
import { COLOR_SCHEMES, COLOR_GROUPS, FONT_OPTIONS, getColorScheme, schemeToCSS, BG_OPTIONS, getBgColor } from '../theme/presets.js';
import { getIconGuide } from '../templates/h2-icons.js';
import { renderInfoForm } from './info-form.js';
import { refreshTemplatePicker } from './template-picker.js';

export function initToolbar() {
  // ---- Template button ----
  document.getElementById('tplBtn').addEventListener('click', () => {
    refreshTemplatePicker();
    openModal('tplModal');
  });

  // ---- Color scheme button ----
  document.getElementById('colorBtn').addEventListener('click', () => {
    renderColorGrid();
    openModal('colorModal');
  });

  document.getElementById('colorGrid').addEventListener('click', e => {
    const card = e.target.closest('.scheme-card');
    if (!card) return;
    state.colorScheme = card.dataset.id;
    state.bgOverride = null;  // reset bg when switching scheme
    renderColorGrid();
    schedulePreview();
    saveDraft();
  });

  // ---- Background color picker ----
  document.getElementById('bgOptions').addEventListener('click', e => {
    const opt = e.target.closest('.bg-opt');
    if (!opt) return;
    state.bgOverride = opt.dataset.id;
    renderBgOptions();
    schedulePreview();
    saveDraft();
  });

  // ---- Typography button ----
  document.getElementById('typoBtn').addEventListener('click', () => {
    renderTypoPanel();
    openModal('typoModal');
  });

  initTypoControls();

  // ---- Icon guide button ----
  document.getElementById('iconGuideBtn').addEventListener('click', () => {
    renderIconGuide();
    openModal('iconGuideModal');
  });

  // ---- Load button ----
  document.getElementById('loadBtn').addEventListener('click', () => {
    document.getElementById('loadFile').click();
  });

  document.getElementById('loadFile').addEventListener('change', e => {
    const f = e.target.files[0];
    if (!f) return;
    const fr = new FileReader();
    fr.onload = () => {
      const ok = loadHTML(fr.result);
      if (ok) {
        renderInfoForm();
        refreshTemplatePicker();
        renderTypoPanel();
        alert('已加载：' + (state.personal.name || '简历'));
      }
      e.target.value = '';
    };
    fr.readAsText(f);
  });

  // ---- Save & PDF buttons ----
  document.getElementById('saveBtn').addEventListener('click', () => saveHTML().catch(e => alert('保存失败：'+e.message)));
  document.getElementById('pdfBtn').addEventListener('click', () => exportPDF());

  // ---- Modal close handlers ----
  document.querySelectorAll('[data-close]').forEach(x => {
    x.addEventListener('click', () => closeModal(x.dataset.close));
  });
  document.querySelectorAll('.modal-mask').forEach(m => {
    m.addEventListener('click', e => { if (e.target === m) m.classList.remove('show'); });
  });
}

/* ---- Color scheme grid ---- */
function renderColorGrid() {
  let h = '';
  for (const group of COLOR_GROUPS) {
    const schemes = COLOR_SCHEMES.filter(s => s.group === group);
    if (!schemes.length) continue;
    h += `<div class="scheme-group-title">${group}</div><div class="scheme-row">`;
    for (const s of schemes) {
      const active = state.colorScheme === s.id ? ' active' : '';
      h += `<div class="scheme-card${active}" data-id="${s.id}" title="${s.name}">
        <div class="scheme-preview" style="background:${s.bg}">
          <div class="sp-bar" style="background:${s.primary}"></div>
          <div class="sp-dot" style="background:${s.accent}"></div>
          <div class="sp-text" style="background:${s.text}"></div>
        </div>
        <div class="scheme-name">${s.name}</div>
      </div>`;
    }
    h += '</div>';
  }
  document.getElementById('colorGrid').innerHTML = h;
  renderBgOptions();
}

/* ---- Background color options ---- */
function renderBgOptions() {
  const scheme = getColorScheme(state.colorScheme);
  const group = scheme.group;
  const options = BG_OPTIONS[group] || [];
  const current = state.bgOverride || 'default';

  // Show tip with current scheme's group
  const tip = document.getElementById('bgTip');
  if (tip) tip.textContent = `当前配色「${scheme.name}」属于${group}，选择背景色：`;

  let h = '';
  for (const opt of options) {
    const active = current === opt.id ? ' active' : '';
    const label = opt.id === 'default' ? `${opt.name}（默认）` : opt.name;
    h += `<div class="bg-opt${active}" data-id="${opt.id}" title="${label}">
      <div class="bg-swatch" style="background:${opt.color}"></div>
      <div class="bg-name">${label}</div>
    </div>`;
  }
  document.getElementById('bgOptions').innerHTML = h;
}

/* ---- Typography panel ---- */
function renderTypoPanel() {
  const fontSel = document.getElementById('typoFont');
  fontSel.innerHTML = FONT_OPTIONS.map(f =>
    `<option value="${f.id}" ${state.typography.fontFamily === f.id ? 'selected' : ''}>${f.label}</option>`
  ).join('');

  const t = state.typography;
  setSelectValue('typoFontSize', t.fontSize);
  setSelectValue('typoLineHeight', t.lineHeight);
  setSelectValue('typoLetterSpacing', t.letterSpacing);
  setSelectValue('typoPSpacing', t.paragraphSpacing);
  setSelectValue('typoContentPadding', t.contentPadding ?? 20);
  setSelectValue('typoAlign', t.textAlign);
}

function setSelectValue(id, val) {
  const el = document.getElementById(id);
  if (!el) return;
  const strVal = String(val);
  for (const opt of el.options) {
    opt.selected = opt.value === strVal;
  }
}

function initTypoControls() {
  const bindSelect = (id, key) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('change', e => {
      const v = parseFloat(e.target.value);
      state.typography[key] = v;
      schedulePreview();
      saveDraft();
    });
  };

  bindSelect('typoFontSize', 'fontSize');
  bindSelect('typoLineHeight', 'lineHeight');
  bindSelect('typoLetterSpacing', 'letterSpacing');
  bindSelect('typoPSpacing', 'paragraphSpacing');
  bindSelect('typoContentPadding', 'contentPadding');

  document.getElementById('typoFont').addEventListener('change', e => {
    state.typography.fontFamily = e.target.value;
    schedulePreview();
    saveDraft();
  });

  document.getElementById('typoAlign').addEventListener('change', e => {
    state.typography.textAlign = e.target.value;
    schedulePreview();
    saveDraft();
  });

  document.getElementById('typoReset').addEventListener('click', () => {
    state.typography = {
      fontFamily: 'system', fontSize: 15, lineHeight: 1.8,
      letterSpacing: 0.3, paragraphSpacing: 8, textAlign: 'justify',
      contentPadding: 20,
    };
    renderTypoPanel();
    schedulePreview();
    saveDraft();
  });
}

function openModal(id) { document.getElementById(id).classList.add('show'); }
function closeModal(id) { document.getElementById(id).classList.remove('show'); }

/* ---- Icon guide ---- */
function renderIconGuide() {
  const guide = getIconGuide();
  let h = '<div class="icon-guide">';
  for (const entry of guide) {
    h += `<div class="ig-row">
      <div class="ig-icon">${entry.icon}</div>
      <div class="ig-keywords">${entry.keywords.join('、')}</div>
    </div>`;
  }
  h += '</div>';
  document.getElementById('iconGuideList').innerHTML = h;
}

export { schemeToCSS, getColorScheme };
