/* ==================== Main Entry Point ==================== */
/* Assembles all modules and initializes the application. */

import { state, subscribe } from './state.js';
import { fillIcons } from './icons.js';
import { createEditor } from './editor/md-editor.js';
import { initPreview, schedulePreview } from './render/preview.js';
import { initToolbar } from './ui/toolbar.js';
import { initSplitView } from './ui/split-view.js';
import { initTemplatePicker, refreshTemplatePicker } from './ui/template-picker.js';
import { initInfoForm, renderInfoForm } from './ui/info-form.js';
import { loadDraft, saveDraft } from './store.js';

// Register templates (side-effect imports)
import './templates/colorblock.js';
import './templates/timeline.js';

let editor;

function init() {
  // 1. Load draft from localStorage
  const draft = loadDraft();
  if (draft) {
    Object.assign(state, draft);
  }

  // 2. Fill SVG icons in the toolbar
  fillIcons();

  // 3. Create CodeMirror editor
  editor = createEditor(document.getElementById('cmHost'), {
    value: state.markdown,
    onChange: (val) => {
      state.markdown = val;
      state.cursorPos = editor.getCursor();
      schedulePreview();
      saveDraft();
    },
  });

  // 4. Subscribe editor to external state changes (e.g., loadHTML)
  subscribe(s => {
    if (editor.getValue() !== s.markdown) {
      editor.setValue(s.markdown);
    }
  });

  // 5. Initialize preview (subscribes to state, renders iframe)
  initPreview();

  // 6. Initialize UI components
  initToolbar();
  initSplitView();
  initTemplatePicker();
  initInfoForm();

  // 7. Tab switching (Markdown ↔ Personal Info)
  document.querySelectorAll('.etab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.etab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('.editor-panel').forEach(p => p.classList.remove('active'));
      document.getElementById('panel-' + tab.dataset.tab).classList.add('active');
      if (tab.dataset.tab === 'md') {
        setTimeout(() => editor.focus(), 50);
      }
    });
  });

  // 8. Restore cursor position
  if (state.cursorPos) {
    setTimeout(() => editor.setCursor(state.cursorPos), 200);
  }

  // 9. Focus editor
  setTimeout(() => editor.focus(), 300);
}

// Run init when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
