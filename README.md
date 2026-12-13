<div align="center">

# TekTool

**Developer tools in one place**

### [Live Demo](https://gitmubeen.github.io/TekTool//)

[English](#english) | [العربية](#arabic)

</div>

---

<a id="english"></a>

## English

TekTool is a free, open-source toolbox for developers. No sign-up, Arabic and English interface, and your input is processed in your browser.

### Tools

| Tool | What it does |
|---|---|
| JSON Formatter | Format, minify and validate JSON |
| Regex Tester | Test patterns and highlight matches |
| Text Diff | Compare two texts line by line |
| Base64 | Encode and decode text |
| SQL Formatter | Format SQL queries |
| JWT Decoder | Read a token without verifying its signature |

### Usage

1. Pick a tool.
2. Paste your text.
3. Press the action button, or `Ctrl/⌘ + Enter`.

### Privacy

Your input is not sent to a server. The page loads a font from Google Fonts and the SQL library from jsDelivr.

### Run locally

```bash
git clone https://gitmubeen.github.io/TekTool/
cd TekTool
```

Then open `index.html`. No build step.

### Project structure

```text
TekTool/
├── index.html      page layout
├── style.css       theme
└── js/
    ├── core.js     tool registry and helpers
    ├── app.js      language, routing, rendering
    └── tools/      one file per tool
```

### Add a tool

1. Create `js/tools/upper.js`:

```js
registerTool({
  id: 'upper',
  name: 'Uppercase',
  desc: { ar: 'تحويل لأحرف كبيرة', en: 'Convert to uppercase' },
  fields: [{ id: 'input' }],
  actions: [{ label: { ar: 'تحويل', en: 'Convert' }, run: ({ input }) => input.toUpperCase() }],
});
```

2. In `index.html`, add `<script src="js/tools/upper.js"></script>` before `js/app.js`.

---

<a id="arabic"></a>

<div dir="rtl">

## العربية

‏TekTool موقع مجاني ومفتوح المصدر يجمع أدوات المبرمج في مكان واحد. بلا تسجيل دخول، بواجهة عربية وإنجليزية، ويعالج نصوصك داخل متصفحك.

### الأدوات

| الأداة | وظيفتها |
|---|---|
| JSON Formatter | تنسيق وضغط وفحص JSON |
| Regex Tester | اختبار الأنماط وإظهار المطابقات |
| Text Diff | مقارنة نصين سطراً بسطر |
| Base64 | ترميز وفك ترميز النصوص |
| SQL Formatter | تنسيق استعلامات SQL |
| JWT Decoder | قراءة الرمز دون التحقق من توقيعه |

### طريقة الاستخدام

1. اختر الأداة.
2. الصق النص.
3. اضغط زر التنفيذ، أو `Ctrl/⌘ + Enter`.

### الخصوصية

لا تُرسل نصوصك إلى خادم. تحمّل الصفحة الخط من Google Fonts ومكتبة SQL من jsDelivr.

### التشغيل وإضافة الأدوات

اتبع الخطوات في القسم الإنجليزي: [Run locally](#run-locally) و[Add a tool](#add-a-tool).

</div>

---

## Contributing · المساهمة

Issues and pull requests are welcome. نرحب بالأفكار والمساهمات.

## License · الرخصة

[MIT](LICENSE)