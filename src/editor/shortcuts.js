/* ==================== Markdown Shortcuts & Snippets ==================== */

/** Wrap the current selection with a marker (e.g. ** for bold). */
export function wrapSelection(view, marker) {
  const { from, to } = view.state.selection.main;
  if (from === to) {
    view.dispatch({
      changes: { from, to, insert: marker + marker },
      selection: { anchor: from + marker.length },
    });
  } else {
    const text = view.state.sliceDoc(from, to);
    view.dispatch({
      changes: { from, to, insert: marker + text + marker },
      selection: { anchor: from + marker.length, head: to + marker.length },
    });
  }
}

/** Insert a Markdown link template. */
export function insertLink(view) {
  const { from, to } = view.state.selection.main;
  const text = from !== to ? view.state.sliceDoc(from, to) : '链接文本';
  const insert = `[${text}](https://)`;
  view.dispatch({
    changes: { from, to, insert },
    selection: { anchor: from + insert.length - 1 },
  });
}

/** Insert a Markdown table template. */
export function insertTable(view) {
  const { from } = view.state.selection.main;
  const table = `
| 列1 | 列2 | 列3 |
|-----|-----|-----|
|     |     |     |
|     |     |     |

`;
  view.dispatch({
    changes: { from, to: from, insert: table },
    selection: { anchor: from + table.length },
  });
}

/** Insert a fenced code block template. */
export function insertCodeBlock(view) {
  const { from } = view.state.selection.main;
  const block = `\n\`\`\`javascript\n// code here\n\`\`\`\n`;
  view.dispatch({
    changes: { from, to: from, insert: block },
    selection: { anchor: from + block.length - 5 },
  });
}
