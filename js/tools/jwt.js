function decodeJwt({ input }) {
  const parts = input.trim().split('.');
  if (parts.length !== 3) {
    throw { ar: 'الصيغة: header.payload.signature', en: 'Expected header.payload.signature' };
  }
  const [header, payload] = parts.slice(0, 2).map((p) => JSON.parse(base64.decode(p)));

  return {
    text: JSON.stringify({ header, payload }, null, 2),
    msg: { ar: 'لم يتم التحقق من التوقيع', en: 'The signature is not verified' },
  };
}

registerTool({
  id: 'jwt',
  name: 'JWT Decoder',
  desc: { ar: 'فحص محتوى JWT محلياً', en: 'Inspect a JWT locally' },
  fields: [{ id: 'input' }],
  actions: [{ label: { ar: 'فك الترميز', en: 'Decode' }, run: decodeJwt }],
});
