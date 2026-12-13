const MAX_LINES = 2000;

/* Line diff based on the longest common subsequence. */
function diffLines({ before, after }) {
  const a = before.split('\n');
  const b = after.split('\n');
  if (a.length > MAX_LINES || b.length > MAX_LINES) {
    throw { ar: `الحد الأقصى ${MAX_LINES} سطر`, en: `Limit is ${MAX_LINES} lines` };
  }

  const lcs = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      lcs[i][j] = a[i] === b[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
    }
  }

  const rows = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      rows.push(`  ${escapeHtml(a[i])}`);
      i++;
      j++;
    } else if (i < a.length && (j === b.length || lcs[i + 1][j] >= lcs[i][j + 1])) {
      rows.push(`<del>- ${escapeHtml(a[i++])}</del>`);
    } else {
      rows.push(`<ins>+ ${escapeHtml(b[j++])}</ins>`);
    }
  }
  return { html: rows.join('\n') };
}

registerTool({
  id: 'diff',
  name: 'Text Diff',
  desc: { ar: 'مقارنة الأكواد والنصوص', en: 'Compare code and text' },
  fields: [
    { id: 'before', label: { ar: 'النص الأصلي', en: 'Original' } },
    { id: 'after', label: { ar: 'النص الجديد', en: 'Changed' } },
  ],
  actions: [{ label: { ar: 'مقارنة', en: 'Compare' }, run: diffLines }],
});
