function formatSql({ input }) {
  if (!window.sqlFormatter) {
    throw { ar: 'تعذّر تحميل مكتبة SQL', en: 'The SQL library did not load' };
  }
  return sqlFormatter.format(input, { keywordCase: 'upper' });
}

registerTool({
  id: 'sql',
  name: 'SQL Formatter',
  desc: { ar: 'تنسيق استعلامات SQL', en: 'Format SQL queries' },
  fields: [{ id: 'input' }],
  actions: [{ label: { ar: 'تنسيق', en: 'Format' }, run: formatSql }],
});
