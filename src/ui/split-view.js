/* ==================== Split View Resizer ==================== */

import { state } from '../state.js';
import { saveDraft } from '../store.js';

export function initSplitView() {
  applySplitRatio();

  const splitter = document.getElementById('splitter');
  const work = document.getElementById('work');
  let dragging = false;

  splitter.addEventListener('mousedown', e => {
    dragging = true;
    splitter.classList.add('dragging');
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
    e.preventDefault();
  });

  document.addEventListener('mousemove', e => {
    if (!dragging) return;
    const rect = work.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    const clamped = Math.max(0.2, Math.min(0.8, ratio));
    document.getElementById('leftPane').style.flex = `${clamped} 1 0`;
    document.getElementById('rightPane').style.flex = `${1 - clamped} 1 0`;
  });

  document.addEventListener('mouseup', () => {
    if (!dragging) return;
    dragging = false;
    splitter.classList.remove('dragging');
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
    // Persist ratio
    const rect = work.getBoundingClientRect();
    const leftRect = document.getElementById('leftPane').getBoundingClientRect();
    state.splitRatio = leftRect.width / rect.width;
    saveDraft();
  });
}

export function applySplitRatio() {
  const r = state.splitRatio ?? 0.42;
  document.getElementById('leftPane').style.flex = `${r} 1 0`;
  document.getElementById('rightPane').style.flex = `${1 - r} 1 0`;
}
