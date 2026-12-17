const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');

const dir = path.resolve(__dirname, '../../src/data/algo-practice');
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const courses = read(path.join(dir, 'directory.json'));
const sources = new Set();
const numberList = [];
const { problems } = require('../walkthroughs/load.cjs');
const { solutionFiles } = require('../../src/data/solutions/manifest.ts');
const excluded = new Set(['Tries', 'Math & Geometry', 'Bit Manipulation', '1-D Dynamic Programming', '2-D Dynamic Programming']);
const included = problems.filter(problem => !excluded.has(problem.topic));
const topicNames = [...new Set(included.map(problem => problem.topic))];
assert.deepEqual(courses.map(course => course.title), ['Dynamic Programming', ...topicNames]);
const dpSteps = read(path.join(dir, 'tracks/dynamic-programming.json')).chapters.flatMap(ch => ch.steps);
const legacy = new Set(dpSteps.filter(s => s.legacy).map(s => s.legacy));
let javascriptCases = 0;

// Floating-point examples can round differently after the same addition.
function match(value, expected) {
  if (typeof expected === 'number') {
    assert.ok(Number.isFinite(value) && Math.abs(value - expected) <= 1e-9 * Math.max(1, Math.abs(expected)), `${value} differs from ${expected}`);
  } else if (Array.isArray(expected)) {
    assert.ok(Array.isArray(value));
    assert.equal(value.length, expected.length);
    expected.forEach((item, i) => match(value[i], item));
  } else if (expected !== null && typeof expected === 'object') {
    assert.deepEqual(Object.keys(value).sort(), Object.keys(expected).sort());
    for (const key of Object.keys(expected)) match(value[key], expected[key]);
  } else assert.equal(value, expected);
}

for (const course of courses) {
  const { chapters } = read(path.join(dir, 'tracks', course.slug + '.json'));
  assert.ok(chapters.length > 0);
  const steps = chapters.flatMap(ch => ch.steps);
  assert.equal(new Set(steps.map(s => s.slug)).size, steps.length, course.title);
  assert.equal(steps.filter(s => !s.problemId).length, course.lessons);
  assert.equal(steps.filter(s => s.problemId).length, course.challenges);
  if (course.slug === 'dynamic-programming') numberList.push(...steps.map(s => s.number));
  else {
    const practiceNumbers = steps.filter(step => !step.problemId).map(step => step.number);
    assert.deepEqual(practiceNumbers, practiceNumbers.map((_, i) => String(i + 1)), course.title + ' lesson order');
    const expected = included.filter(p => p.topic === course.title).map(p => p.id).sort((a, b) => a - b);
    assert.deepEqual(steps.filter(s => s.problemId).map(s => s.problemId).sort((a, b) => a - b), expected, course.title);
    for (const chapter of chapters) {
      assert.ok(chapter.bridge.trim() && chapter.steps.length && !chapter.steps[0].problemId, course.title + ' ' + chapter.title);
    }
  }
  for (const step of steps) {
    assert.equal([step.legacy, step.problemId, step.source].filter(Boolean).length, 1, step.title);
    if (step.problemId) {
      const file = path.resolve(dir, '../../../public/solutions', solutionFiles[step.problemId]);
      const solution = read(file);
      assert.ok(solution.code && solution.jsCode, step.title);
      for (const language of ['python', 'javascript']) {
        assert.ok(solution.englishPseudocode[language], step.title);
        const traceDir = language === 'python' ? 'generated-python' : 'generated';
        assert.ok(fs.existsSync(path.join(dir, '../walkthroughs', traceDir, step.problemId + '.json')), step.title);
      }
      continue;
    }
    if (step.legacy) {
      assert.ok(legacy.has(step.legacy), step.legacy);
      continue;
    }
    assert.ok(step.source, step.title);
    sources.add(step.source);
  }
}
assert.deepEqual(numberList, [
  ...Array.from({ length: 212 }, (_, i) => String(i + 1)),
  ...Array.from({ length: 56 }, (_, i) => 'E' + (i + 1)),
]);
const local = fs.readdirSync(path.join(dir, 'lessons')).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5));
assert.deepEqual([...sources].sort(), local.sort(), 'Each lesson file must be reachable');
const patternLessons = path.join(dir, '../pattern-practice/lessons');
const rankedLessons = path.join(dir, '../most-solved/lessons');
const dailySkills = path.join(dir, '../daily-questions/skills');
const files = [...sources].map(name => path.join(dir, 'lessons', name + '.json'))
  .concat([patternLessons, rankedLessons, dailySkills].flatMap(folder => fs.readdirSync(folder).filter(name => name.endsWith('.json')).map(name => path.join(folder, name))));
async function checkLessonExamples() {
  for (const file of files) {
    const name = path.basename(file);
    const doc = read(file);
    assert.ok(doc.descriptionMarkdown.includes('**Examples**'), name);
    assert.ok(doc.cases.length && doc.solutions.length, name);
    for (const solution of doc.solutions) {
      for (const key of ['intuition','approach','explanation','code','pythonCode','timeComplexity','spaceComplexity','walkthrough','pythonWalkthrough']) {
        assert.ok(typeof solution[key] === 'string' && solution[key].trim(), name + ' ' + key);
      }
      const symbols = (solution.timeComplexity + ' ' + solution.spaceComplexity).match(/(?<![A-Za-z])[A-Z](?![A-Za-z])/g) || [];
      for (const symbol of symbols) {
        if (symbol !== 'O') assert.ok(solution.variables[symbol], name + ' undefined complexity symbol ' + symbol);
      }
      assert.ok(solution.hints.length && solution.hints.every(h => h.trim()), name);
      for (const text of Object.values(solution.englishPseudocode)) assert.ok(text.includes('FUNCTION') && /\n +\S/.test(text), name);
      for (const [i, { args, want }] of doc.cases.entries()) {
        const printed = [];
        try {
          const entry = doc.entryPoint || 'solve';
          assert.match(entry, /^[a-zA-Z_$][a-zA-Z0-9_$]*$/);
          const returned = await vm.runInNewContext(solution.code + '\n' + entry + '(...args)', { args: structuredClone(args), console: { log: v => printed.push(v) } }, { timeout: 1500 });
          const actual = doc.output === 'prints' ? printed : returned;
          match(JSON.parse(JSON.stringify(actual)), want);
        } catch (error) {
          throw new Error(name + ' JavaScript example ' + (i + 1) + ': ' + error.message, { cause: error });
        }
        javascriptCases++;
      }
    }
  }
  console.log(files.length + ' lesson files, '+javascriptCases+' JavaScript examples passed.');
  execFileSync('python3', ['-B', path.join(__dirname, 'check-python.py')], { stdio: 'inherit' });
}

checkLessonExamples().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
