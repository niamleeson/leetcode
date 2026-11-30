const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const ts = require('typescript');
const { Script } = require('node:vm');
const { translate } = require('../pseudocode/javascript-english.cjs');
const reviewed = require('../pseudocode/reviewed.json');
const authored = require('./javascript-solutions.cjs');

const root = path.resolve(__dirname, '../..');
const generated = path.join(root, 'src/data/most-solved/generated');
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const catalog = path.join(root, 'public', read(path.join(root, 'tools/catalog/coverage.json')).contentBase);
const plans = Object.fromEntries(fs.readFileSync(path.join(__dirname, 'query-plans.txt'), 'utf8').trim().split('\n').map(line => line.split('|')));
const overrides = new Map();
for (const line of fs.readFileSync(path.join(__dirname, 'guide-overrides.txt'), 'utf8').trim().split('\n')) {
  const [id, langs, plan] = line.split('|');
  for (const lang of langs === 'both' ? ['python', 'javascript'] : [langs]) overrides.set(id + '/' + lang, plan.replaceAll('~', '\n'));
}
const curated = require(path.join(root, 'src/data/solutions/manifest.ts')).solutionFiles;
const guides = new Map();
const python = [];
for (const topic of read(path.join(generated, 'directory.json'))) {
  const chapter = read(path.join(generated, 'tracks', topic.slug + '.json'));
  const group = {};
  for (const step of chapter.chapters.flatMap(c => c.steps)) {
    if (!step.problemId || step.source || curated[step.problemId]) continue;
    const doc = read(path.join(catalog, step.problemId + '.json'));
    const implementations = Object.fromEntries(doc.solutions.map(s => [s.language, s]));
    const guide = group[doc.id] = { pseudocode: {} };
    if (!implementations.javascript && (implementations.typescript || authored[doc.id])) {
      const source = implementations.typescript || implementations.python;
      const js = authored[doc.id] ? authored[doc.id].toString() : ts.transpileModule(source.code, { compilerOptions: { target: ts.ScriptTarget.ES2020, removeComments: false } }).outputText.replace(/^export \{\};?$/gm, '').trim();
      new Script(js, { filename: 'ranked-' + doc.id + '.js' });
      guide.javascript = { language: 'javascript', label: 'JavaScript', code: js, sourceId: source.sourceId };
      guide.adaptedFrom = source.label;
      implementations.javascript = guide.javascript;
    }
    if (!['javascript', 'database', 'tables'].includes(topic.slug) && (!implementations.python || !implementations.javascript)) {
      throw Error('Missing Python or JavaScript solution for #' + doc.id);
    }
    if (implementations.sql) {
      if (!plans[doc.id]) throw Error('Missing SQL plan for ' + doc.id);
      guide.pseudocode.sql = 'QUERY ' + doc.title + '\n    ' + plans[doc.id].replaceAll('~', '\n    ');
    }
    for (const lang of ['javascript', 'python']) {
      if (!implementations[lang]) continue;
      const code = implementations[lang].code;
      const override = overrides.get(doc.id + '/' + lang) || reviewed[createHash('sha256').update(code).digest('hex')];
      if (override) guide.pseudocode[lang] = override;
      else if (lang === 'python') python.push({ id: doc.id, code, guide });
      else {
        try { guide.pseudocode.javascript = translate(code); }
        catch (err) { throw Error('JavaScript pseudocode for #' + doc.id + ': ' + err.message); }
      }
    }
  }
  if (Object.keys(group).length) guides.set(topic.slug, group);
}
const renderer = path.join(root, 'tools/pseudocode/python_english.py');
const out = JSON.parse(execFileSync('python3', ['-B', renderer], {
  input: JSON.stringify(python.map(v => v.code)), encoding: 'utf8', maxBuffer: 32 * 1024 * 1024,
}));
python.forEach(({ guide }, i) => { guide.pseudocode.python = out[i]; });
const dir = path.join(generated, 'catalog');
fs.mkdirSync(dir, { recursive: true });
for (const [topic, group] of guides) {
  const file = path.join(dir, topic + '.json');
  const text = JSON.stringify(group) + '\n';
  if (process.argv.includes('--check')) {
    if (text !== fs.readFileSync(file, 'utf8')) throw Error('Stale study guides for ' + topic);
  } else fs.writeFileSync(file, text);
}
console.log([...guides.values()].reduce((n, g) => n + Object.keys(g).length, 0) + ' catalog applications with ranked study guides.');
