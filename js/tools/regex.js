function testRegex({ pattern, flags, input }) {
  const re = new RegExp(pattern, flags.includes('g') ? flags : flags + 'g');
  let html = '';
  let end = 0;
  let count = 0;

  for (const match of input.matchAll(re)) {
    html += escapeHtml(input.slice(end, match.index)) + `<mark>${escapeHtml(match[0])}</mark>`;
    end = match.index + match[0].length;
    count++;
  }

  return {
    html: html + escapeHtml(input.slice(end)),
    msg: { ar: `عدد المطابقات: ${count}`, en: `Matches: ${count}` },
  };
}

registerTool({
  id: 'regex',
  name: 'Regex Tester',
  desc: { ar: 'اختبار التعابير المنتظمة', en: 'Test regular expressions' },
  fields: [
    { id: 'pattern', label: { ar: 'النمط', en: 'Pattern' }, line: true },
    { id: 'flags', label: { ar: 'الخيارات', en: 'Flags' }, line: true, value: 'g' },
    { id: 'input', label: { ar: 'النص المختبَر', en: 'Test text' } },
  ],
  actions: [{ label: { ar: 'اختبار', en: 'Test' }, run: testRegex }],
});
