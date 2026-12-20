const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const { preparationDocument } = require('./preparation-document.cjs');

const root = path.resolve(__dirname, '../..');
const entriesDirectory = path.join(root, 'src/data/daily-questions/entries');
const preparationDirectory = path.join(root, 'src/data/daily-questions/preparation');
const importsDirectory = path.join(__dirname, 'imports');
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const references = new Map();

for (const filename of fs.readdirSync(importsDirectory).filter(name => name.endsWith('.md'))) {
  const markdown = fs.readFileSync(path.join(importsDirectory, filename), 'utf8');
  const sections = [...markdown.matchAll(/^## ([A-Za-z]+) (\d{1,2}), (\d{4}) — #(\d+)\. [^\n]*\n([\s\S]*?)(?=^## |$(?![\s\S]))/gm)];
  assert.ok(sections.length, `${filename}: dated questions are present`);
  for (const [, month, day, year, id, section] of sections) {
    const monthIndex = months.indexOf(month);
    assert.ok(monthIndex >= 0, `${filename}: valid month`);
    const date = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${day.padStart(2, '0')}`;
    const codes = [...section.matchAll(/```javascript\r?\n([\s\S]*?)\r?\n```/g)]
      .map(match => match[1]).filter(code => /^(?:var|class|function)\s/.test(code));
    const pythonCodes = [...section.matchAll(/```python\r?\n([\s\S]*?)\r?\n```/g)]
      .map(match => match[1]).filter(code => /^(?:class|def)\s/.test(code));
    assert.ok(codes.length, `${date}: selected solutions are present`);
    assert.ok(!references.has(date), `${date}: only one source entry per date`);
    references.set(date, { id: Number(id), codes, pythonCodes });
  }
}

for (const filename of fs.readdirSync(importsDirectory).filter(name => /\.(js|py)$/.test(name))) {
  const match = filename.match(/^(\d{4}-\d{2}-\d{2})-(\d+)-[a-z0-9-]+\.(js|py)$/);
  assert.ok(match, `${filename}: supplemental code identifies its study date and problem ID`);
  const [, date, id, language] = match;
  const reference = references.get(date);
  assert.ok(reference, `${filename}: supplemental code belongs to an imported date`);
  assert.equal(Number(id), reference.id, `${filename}: supplemental problem ID matches the date`);
  const code = fs.readFileSync(path.join(importsDirectory, filename), 'utf8').replace(/\r?\n$/, '');
  assert.ok((language === 'py' ? /^(?:class|def)\s/ : /^(?:var|class|function)\s/).test(code), `${filename}: a complete selected solution is present`);
  const codes = language === 'py' ? reference.pythonCodes : reference.codes;
  assert.ok(!codes.includes(code), `${filename}: supplemental code is not a duplicate`);
  codes.push(code);
}

const entries = fs.readdirSync(entriesDirectory).filter(name => name.endsWith('.json'));
assert.equal(entries.length, references.size, 'Every imported date has one saved entry');
// Read the literal registration without executing the Vite-only article loaders.
const indexPath = path.join(entriesDirectory, '../index.ts');
const source = ts.createSourceFile(indexPath, fs.readFileSync(indexPath, 'utf8'), ts.ScriptTarget.Latest);
const registration = source.statements.filter(ts.isVariableStatement).flatMap(s => [...s.declarationList.declarations])
  .find(declaration => declaration.name.getText(source) === 'dailyQuestions')?.initializer;
assert.ok(registration && ts.isArrayLiteralExpression(registration), 'The daily index declares its date and problem ID pairs');
const indexedDates = new Set();
for (const row of registration.elements) {
  assert.ok(ts.isObjectLiteralExpression(row), 'Each daily index row contains a date and problem ID');
  const property = name => row.properties.find(p => ts.isPropertyAssignment(p) && p.name.getText(source) === name)?.initializer;
  const date = property('date');
  const id = property('problemId');
  assert.ok(date && ts.isStringLiteral(date) && id && ts.isNumericLiteral(id), 'Each daily index row needs a literal date and problem ID');
  assert.ok(!indexedDates.has(date.text), `${date.text}: duplicate date in the daily index`);
  assert.equal(Number(id.text), references.get(date.text)?.id, `${date.text}: indexed problem ID must match the imported question`);
  indexedDates.add(date.text);
}
assert.deepEqual(indexedDates, new Set(references.keys()), 'The daily index includes every imported date');
let solutionCount = 0;
for (const filename of entries) {
  const document = JSON.parse(fs.readFileSync(path.join(entriesDirectory, filename), 'utf8'));
  const reference = references.get(document.date);
  assert.ok(reference, `${filename}: date appears in the imported notes`);
  assert.equal(filename, `${document.date}.json`, 'Entries are named by study date');
  assert.equal(document.id, reference.id, `${filename}: original problem ID is preserved`);
  assert.deepEqual(document.solutions.map(solution => solution.code).sort(), [...reference.codes].sort(), `${filename}: every selected solution is preserved exactly, regardless of display order`);
  assert.deepEqual(document.solutions.flatMap(solution => solution.pythonCode ? [solution.pythonCode] : []).sort(), [...reference.pythonCodes].sort(), `${filename}: saved Python solutions match the source`);
  assert.ok(['same-approach', 'different-approach'].includes(document.comparison.kind));
  assert.ok(document.comparison.summary.trim());
  assert.ok(document.comparison.details.length > 0);
  for (const solution of document.solutions) {
    for (const field of ['title', 'intuition', 'approach', 'explanation', 'timeComplexity', 'spaceComplexity', 'example', 'walkthrough']) {
      assert.ok(typeof solution[field] === 'string' && solution[field].trim(), `${filename}: ${field} is present`);
    }
    assert.ok(Array.isArray(solution.hints) && solution.hints.length > 0 && solution.hints.every(hint => typeof hint === 'string' && hint.trim()), `${filename}: incremental hints are present`);
    assert.ok(solution.englishPseudocode?.javascript?.includes('\n'), `${filename}: structured JavaScript pseudocode is present`);
    if (solution.pythonCode) assert.ok(solution.englishPseudocode.python?.includes('\n'), `${filename}: matching Python pseudocode is present`);
    const breakdown = solution.timeComplexityBreakdown;
    assert.ok(breakdown?.variables?.trim() && breakdown.note?.trim(), `${filename}: complexity derivation is explained`);
    assert.ok(Array.isArray(breakdown.phases) && breakdown.phases.length > 0 && breakdown.phases.every(phase => phase.label?.trim() && phase.cost?.trim()), `${filename}: complexity phases are present`);
    assert.ok(Array.isArray(breakdown.simplifications) && breakdown.simplifications.length > 0 && breakdown.simplifications.every(expression => expression.trim()), `${filename}: complexity calculation is present`);
    assert.ok(Object.keys(solution.variables).length, `${filename}: complexity variables are explained`);
    assert.ok(Object.values(solution.variables).every(value => typeof value === 'string' && value.trim()));
    if (solution.pythonCode) assert.ok(solution.pythonWalkthrough?.trim(), `${filename}: Python has its own matching walkthrough`);
    for (const trace of [solution.walkthrough, solution.pythonWalkthrough].filter(Boolean)) {
      assert.doesNotMatch(trace, /^#{1,6}\s|^```/m, `${filename}: walkthrough is an execution trace, not Markdown`);
    }
    assert.equal(solution.walkthroughMarkdown, undefined, `${filename}: use the shared execution-trace format`);
    assert.equal(solution.pythonWalkthroughMarkdown, undefined, `${filename}: use the shared Python execution-trace format`);
    solutionCount++;
  }
}
const lessons = fs.readdirSync(preparationDirectory).filter(name => name.endsWith('.json'));
const lessonFiles = new Set(lessons);
const skillsDirectory = path.join(preparationDirectory, '../skills');
const skillFiles = fs.readdirSync(skillsDirectory).filter(name => name.endsWith('.json'));
const usedSkills = new Set();
for (const entry of entries) {
  assert.ok(lessonFiles.has(entry), `${entry}: add a matching preparation lesson`);
}
const hasText = value => typeof value === 'string' && value.trim().length > 0;
for (const filename of lessons) {
  const lesson = JSON.parse(fs.readFileSync(path.join(preparationDirectory, filename), 'utf8'));
  assert.ok(/^\d{4}-\d{2}-\d{2}\.json$/.test(filename), `${filename}: name a preparation lesson YYYY-MM-DD.json`);
  assert.equal(lesson?.date, filename.slice(0, -5), `${filename}: preparation date must match its filename`);
  const date = Date.parse(lesson.date);
  assert.ok(Number.isFinite(date) && new Date(date).toISOString().slice(0, 10) === lesson.date, `${filename}: valid calendar date`);
  const reference = references.get(lesson.date);
  assert.ok(reference, `${filename}: preparation lesson needs a matching daily question`);
  assert.equal(lesson.id, reference.id, `${filename}: preparation problem ID must match the daily question`);
  for (const field of ['title', 'goal']) assert.ok(hasText(lesson[field]), `${filename}: preparation ${field} is required`);
  assert.ok(Array.isArray(lesson.lessons) && lesson.lessons.length >= 2, `${filename}: add a progression of coding lessons`);
  const slugs = new Set();
  const prompts = new Set();
  for (const skill of lesson.lessons) {
    assert.ok(hasText(skill.title) && hasText(skill.slug) && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(skill.slug), `${filename}: each skill needs a title and URL slug`);
    assert.ok(!slugs.has(skill.slug), `${filename}: duplicated skill ${skill.slug}`);
    slugs.add(skill.slug);
    const sources = [skill.source, skill.legacy, skill.dailySolution].filter(value => value !== undefined);
    assert.ok(sources.length <= 1, skill.slug + ': ambiguous lesson source');
    if (!sources.length) usedSkills.add(skill.slug + '.json');
    if (skill.dailySolution !== undefined) {
      assert.ok(Number.isInteger(skill.dailySolution) && skill.dailySolution >= 0, skill.slug + ': invalid solution index');
    }
    const document = preparationDocument(lesson, skill);
    assert.ok(skill.dailySolution !== undefined || hasText(document.descriptionMarkdown), skill.slug + ': missing practice problem');
    assert.ok(document.solutions.length && document.solutions.every(s => s?.code && s.pythonCode), skill.slug + ': missing bilingual solution');
    if (skill.checks === undefined) continue;
    assert.ok(Array.isArray(skill.checks), `${filename}: expected a list of checks in ${skill.slug}`);
    for (const [index, step] of skill.checks.entries()) {
      const exercise = `${filename} / ${skill.slug} exercise ${index + 1}`;
      for (const field of ['title', 'concept', 'prompt', 'hint', 'explanation']) {
        assert.ok(hasText(step?.[field]), `${exercise}: ${field} is required`);
      }
      if (step.input !== undefined) assert.ok(hasText(step.input), `${exercise}: input must contain text`);
      const keys = [step.prompt];
      if (step.previous !== undefined) {
        assert.ok(hasText(step.previous?.prompt), `${exercise}: missing previous prompt`);
        keys.push(step.previous.prompt);
        const old = step.previous.answer;
        if (old !== undefined) {
          assert.ok(Array.isArray(old) && old.every(Number.isFinite) && old.includes(step.answer),
            `${exercise}: the new answer must be part of the previous numeric answer`);
        }
      }
      for (const key of keys) {
        assert.ok(!prompts.has(key), `${exercise}: each exercise needs a distinct prompt to save responses independently`);
        prompts.add(key);
      }
      const answer = step.answer;
      const numericList = Array.isArray(answer) && answer.length > 0 && answer.every(Number.isFinite);
      assert.ok(Number.isFinite(answer) || hasText(answer) || numericList, `${exercise}: use a finite number, nonempty short text, or a nonempty list of finite numbers for the answer`);
    }
  }
  assert.ok(Array.isArray(lesson.takeaway) && lesson.takeaway.length > 0 && lesson.takeaway.every(hasText), `${filename}: add at least one nonempty takeaway`);
}
assert.deepEqual(usedSkills, new Set(skillFiles), 'Each linked coding lesson must exist and be reachable from a daily question');
for (const filename of skillFiles) {
  const skill = JSON.parse(fs.readFileSync(path.join(skillsDirectory, filename), 'utf8'));
  assert.ok(hasText(skill.descriptionMarkdown) && skill.solutions?.length && skill.cases?.length, `${filename}: add a coding task, solution, and test cases`);
  assert.ok(hasText(skill.designCheck?.question) && hasText(skill.designCheck?.answer), `${filename}: add a design question and reasoning learners can compare against`);
  for (const solution of skill.solutions) {
    for (const field of ['title', 'code', 'pythonCode', 'walkthrough', 'pythonWalkthrough']) assert.ok(hasText(solution[field]), `${filename}: missing ${field}`);
    for (const language of ['javascript', 'python']) assert.ok(hasText(solution.englishPseudocode?.[language]), `${filename}: missing ${language} pseudocode`);
  }
}
console.log(JSON.stringify({ passed: true, dailyQuestions: entries.length, exactSavedSolutions: solutionCount, preparationCourses: lessons.length, codingLessons: skillFiles.length }));
