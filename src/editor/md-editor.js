/* ==================== CodeMirror 6 Markdown Editor ==================== */

import { basicSetup, EditorView } from 'codemirror';
import { markdown } from '@codemirror/lang-markdown';
import { languages } from '@codemirror/language-data';
import { wrapSelection, insertLink, insertTable, insertCodeBlock } from './shortcuts.js';

/**
 * Create a CodeMirror 6 Markdown editor.
 * @param {HTMLElement} parent - container element
 * @param {object} opts - { value, onChange, onCursor }
 * @returns {object} editor handle
 */
export function createEditor(parent, opts = {}) {
  let suppressChange = false;

  const view = new EditorView({
    parent,
    doc: opts.value || '',
    extensions: [
      basicSetup,
      markdown({ codeLanguages: languages }),
      EditorView.lineWrapping,
      EditorView.theme({
        '&': { height: '100%', backgroundColor: '#fff' },
        '.cm-scroller': {
          fontFamily: "'JetBrains Mono','Fira Code',ui-monospace,'SF Mono',Menlo,monospace",
          fontSize: '13.5px',
          lineHeight: '1.7',
        },
        '.cm-gutters': {
          backgroundColor: '#F4F7F6',
          borderRight: '1px solid #E6EBEA',
          color: '#8A958F',
        },
        '.cm-activeLine': { backgroundColor: '#F0F5F3' },
        '.cm-activeLineGutter': { backgroundColor: '#E6F6F0' },
        '&.cm-focused': { outline: 'none' },
        // Selection background
        '.cm-selectionBackground': { backgroundColor: 'rgba(29,158,117,.15)' },
        '&.cm-focused .cm-selectionBackground': { backgroundColor: 'rgba(29,158,117,.22)' },
        '.cm-content ::selection': { backgroundColor: 'rgba(29,158,117,.2)' },
        // Search highlight
        '.cm-searchMatch': { backgroundColor: 'rgba(255,213,79,.3)' },
        '.cm-searchMatch.cm-searchMatch-selected': { backgroundColor: 'rgba(255,183,0,.4)' },
      }),
      // Markdown formatting shortcuts
      EditorView.domEventHandlers({
        keydown: (event, v) => handleKeydown(event, v),
      }),
      // Content change listener
      EditorView.updateListener.of(v => {
        if (v.docChanged && opts.onChange && !suppressChange) {
          opts.onChange(v.state.doc.toString());
        }
      }),
    ],
  });

  function handleKeydown(event, v) {
    if (!(event.ctrlKey || event.metaKey)) return false;
    const key = event.key.toLowerCase();

    if (key === 'b') { event.preventDefault(); wrapSelection(v, '**'); return true; }
    if (key === 'i') { event.preventDefault(); wrapSelection(v, '*'); return true; }
    if (key === 'k') { event.preventDefault(); insertLink(v); return true; }
    if (key === 't' && event.shiftKey) { event.preventDefault(); insertTable(v); return true; }
    if (key === '`' && event.shiftKey) { event.preventDefault(); insertCodeBlock(v); return true; }
    return false;
  }

  return {
    getValue: () => view.state.doc.toString(),
    setValue(val) {
      suppressChange = true;
      view.dispatch({
        changes: { from: 0, to: view.state.doc.length, insert: val || '' },
      });
      suppressChange = false;
    },
    getCursor() {
      const head = view.state.selection.main.head;
      const line = view.state.doc.lineAt(head);
      return { line: line.number, ch: head - line.from };
    },
    setCursor(pos) {
      if (!pos) return;
      try {
        const offset = view.state.doc.line(pos.line + 1).from + pos.ch;
        view.dispatch({ selection: { anchor: offset } });
        view.focus();
      } catch (_) {}
    },
    focus: () => view.focus(),
    destroy: () => view.destroy(),
  };
}
