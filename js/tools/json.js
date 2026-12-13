const reformatJson = (indent) => ({ input }) => JSON.stringify(JSON.parse(input), null, indent);

registerTool({
  id: 'json',
  name: 'JSON Formatter',
  desc: { ar: 'تنسيق وفحص JSON', en: 'Format and validate JSON' },
  fields: [{ id: 'input' }],
  actions: [
    { label: { ar: 'تنسيق', en: 'Format' }, run: reformatJson(2) },
    { label: { ar: 'ضغط', en: 'Minify' }, run: reformatJson(0) },
  ],
});
