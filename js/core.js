/* Shared helpers and the tool registry. Loaded before every tool. */
const tools = [];
const registerTool = (tool) => tools.push(tool);

const escapeHtml = (s) =>
  s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

/* UTF-8 safe Base64. Decoding also accepts the URL-safe alphabet. */
const base64 = {
  encode: (s) =>
    btoa(Array.from(new TextEncoder().encode(s), (b) => String.fromCharCode(b)).join('')),
  decode: (s) => {
    const clean = s.replace(/\s/g, '').replace(/-/g, '+').replace(/_/g, '/');
    const bytes = Uint8Array.from(atob(clean), (c) => c.charCodeAt(0));
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  },
};
