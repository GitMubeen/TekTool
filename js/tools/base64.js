registerTool({
  id: 'base64',
  name: 'Base64',
  desc: { ar: 'ترميز وفك ترميز Base64', en: 'Encode and decode Base64' },
  fields: [{ id: 'input' }],
  actions: [
    { label: { ar: 'ترميز', en: 'Encode' }, run: ({ input }) => base64.encode(input) },
    { label: { ar: 'فك الترميز', en: 'Decode' }, run: ({ input }) => base64.decode(input) },
  ],
});
