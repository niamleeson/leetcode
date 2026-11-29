// Publishing step. Keep the translators out of the browser and store each
// translation with the implementation it describes in the same lazy document.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { promisify } = require('node:util');
const { pipeline } = require('node:stream/promises');
const { Readable } = require('node:stream');
const execFile = promisify(require('node:child_process').execFile);
const { translate } = require('./javascript-english.cjs');
const reviewed = require('./reviewed.json');

async function prepare(root, solutionMap, write) {
  const { neetcodeTopics } = require(path.join(root, 'src/data/neetcode250.ts'));
  const targets = [];
  const outputs = [];
  const patternEnglish = {};
  const include = (pair, language, source, label) => {
    if (source) targets.push({ pair, language, source, label });
  };
  for (const solution of Object.values(solutionMap)) {
    // The 9000-series entries hold Markdown architecture notes in both "code" fields.
    if (solution.id >= 9000 && solution.code.startsWith('## ') && solution.jsCode?.startsWith('## ')) continue;
    for (const variant of [solution, solution.followUp].filter(Boolean)) {
      const pair = variant.englishPseudocode = {};
      include(pair, 'python', variant.code, 'Problem ' + solution.id);
      include(pair, 'javascript', variant.jsCode, 'Problem ' + solution.id);
    }
  }
  for (const topic of neetcodeTopics) {
    for (const t of topic.templates) {
      const pair = patternEnglish[t.id] = {};
      for (const lang of ['python', 'javascript']) include(pair, lang, t[lang], 'Pattern ' + t.id);
    }
  }
  outputs.push([path.join(root, 'src/data/pattern-pseudocode.json'), patternEnglish]);
  for (const group of ['daily-questions', 'knapsack']) {
    const dir = path.join(root, 'src/data', group, 'entries');
    for (const name of fs.readdirSync(dir).filter(n => n.endsWith('.json'))) {
      const file = path.join(dir, name);
      const document = JSON.parse(fs.readFileSync(file, 'utf8'));
      for (const s of document.solutions) {
        const pair = s.englishPseudocode = {};
        include(pair, 'javascript', s.code, name + ' / ' + s.title);
        include(pair, 'python', s.pythonCode, name + ' / ' + s.title);
      }
      outputs.push([file, document]);
    }
  }
  const python = targets.filter(t => t.language === 'python');
  const processResult = execFile('python3', ['-B', path.join(__dirname, 'python_english.py')], {
    encoding: 'utf8', maxBuffer: 64 * 1024 * 1024,
  });
  // Stream the full catalog with backpressure while collecting Python's output.
  const [result] = await Promise.all([
    processResult,
    pipeline(Readable.from([JSON.stringify(python.map(t => t.source))]), processResult.child.stdin),
  ]);
  const translations = JSON.parse(result.stdout);
  assert.equal(translations.length, python.length);
  let nextPython = 0;
  for (const { pair, language, source, label } of targets) {
    let english;
    try {
      english = language === 'python' ? translations[nextPython++] : translate(source);
    } catch (error) {
      throw new Error(label + ' (' + language + '): ' + error.message, { cause: error });
    }
    const digest = crypto.createHash('sha256').update(source).digest('hex');
    pair[language] = reviewed[digest] || english;
    assert.ok(pair[language]?.trim(), label + ' has empty pseudocode');
  }
  for (const [file, document] of outputs) {
    const content = JSON.stringify(document, null, 2) + '\n';
    if (write) fs.writeFileSync(file, content);
    else assert.equal(fs.readFileSync(file, 'utf8'), content, 'Stale pseudocode for ' + path.relative(root, file) + '. Run npm run solutions:generate.');
  }
  console.log('English pseudocode: ' + targets.length + ' implementation and pattern translations.');
}
module.exports = { prepare };
