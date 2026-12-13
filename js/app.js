/* UI: routing, language and rendering. Tools never need changes here. */
const UI = {
  ar: {
    tagline: 'أدوات يومية للمبرمج، بلا تسجيل دخول.', input: 'المدخل', result: 'النتيجة',
    copy: 'نسخ النتيجة', clear: 'مسح', done: 'تم', copied: 'تم النسخ',
    noCopy: 'تعذّر النسخ، انسخ النص يدوياً', error: 'خطأ',
    hint: 'اختصار: Ctrl أو ⌘ مع Enter للتنفيذ',
    footer: 'مفتوح المصدر. تتم معالجة نصوصك داخل متصفحك.', other: 'English',
  },
  en: {
    tagline: 'Everyday developer tools, no sign-in.', input: 'Input', result: 'Result',
    copy: 'Copy result', clear: 'Clear', done: 'Done', copied: 'Copied',
    noCopy: 'Copy failed. Copy the text by hand.', error: 'Error',
    hint: 'Shortcut: Ctrl or ⌘ + Enter to run',
    footer: 'Open source. Your text is processed in your browser.', other: 'العربية',
  },
};

const $ = (id) => document.getElementById(id);
const drafts = {}; // Typed values, kept in memory only.
let lang = 'ar';
let tool;
try { if (localStorage.getItem('tektool-lang') === 'en') lang = 'en'; } catch {}

const t = (key) => UI[lang][key];

function element(tag, props, children = []) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function setResult({ text = '', html, msg } = {}) {
  if (html === undefined) $('out').textContent = text;
  else $('out').innerHTML = html; // Tools must escape user text.
  $('msg').textContent = msg?.[lang] ?? msg ?? '';
}

function run(action) {
  try {
    const out = action.run(drafts[tool.id]);
    const result = typeof out === 'string' ? { text: out } : out;
    setResult({ msg: t('done'), ...result });
  } catch (err) {
    setResult({ msg: `${t('error')}: ${err[lang] ?? err.message}` });
  }
}

function renderField({ id, label, line, value = '' }) {
  const values = drafts[tool.id];
  values[id] ??= value;
  const control = element(line ? 'input' : 'textarea', {
    id, value: values[id], dir: 'ltr', spellcheck: false,
    oninput: (e) => (values[id] = e.target.value),
  });
  return element('div', {}, [
    element('label', { htmlFor: id, textContent: label?.[lang] ?? t('input') }),
    control,
  ]);
}

const button = (textContent, onclick, className = '') =>
  element('button', { type: 'button', textContent, onclick, className });

function clearAll() {
  delete drafts[tool.id];
  render();
}

const copyResult = () =>
  navigator.clipboard.writeText($('out').textContent).then(
    () => ($('msg').textContent = t('copied')),
    () => ($('msg').textContent = t('noCopy')),
  );

function render() {
  drafts[tool.id] ??= {};
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  $('tagline').textContent = t('tagline');
  $('hint').textContent = t('hint');
  $('footer').textContent = t('footer');
  $('lang').textContent = t('other');
  $('resultLabel').textContent = t('result');
  $('desc').textContent = tool.desc[lang];

  $('nav').replaceChildren(...tools.map((item) => {
    const tab = button(item.name, () => (location.hash = item.id));
    tab.setAttribute('aria-current', item === tool);
    return tab;
  }));
  $('fields').replaceChildren(...tool.fields.map(renderField));
  $('actions').replaceChildren(
    ...tool.actions.map((a) => button(a.label[lang], () => run(a), 'go')),
    button(t('copy'), copyResult),
    button(t('clear'), clearAll),
  );
  setResult();
}

function route() {
  tool = tools.find((item) => `#${item.id}` === location.hash) ?? tools[0];
  render();
}

$('lang').onclick = () => {
  lang = lang === 'ar' ? 'en' : 'ar';
  try { localStorage.setItem('tektool-lang', lang); } catch {}
  render();
};

addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) run(tool.actions[0]);
});
addEventListener('hashchange', route);
route();
