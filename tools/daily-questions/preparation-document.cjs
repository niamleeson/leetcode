const { existsSync, readFileSync } = require('node:fs');
const path = require('node:path');

const data = path.resolve(__dirname, '../../src/data');
const read = file => JSON.parse(readFileSync(file, 'utf8'));

// Match the lesson sources used by the app without running Vite's import.meta.glob.
function preparationDocument(chapter, step) {
  if (step.dailySolution !== undefined) {
    const entry = read(path.join(data, 'daily-questions/entries', chapter.date + '.json'));
    return { solutions: [entry.solutions[step.dailySolution]] };
  }
  if (step.legacy) {
    const filename = step.legacy + '.json';
    const dp = path.join(data, 'dp-practice/entries', filename);
    return read(existsSync(dp) ? dp : path.join(data, 'knapsack/entries', filename));
  }
  if (step.source) {
    for (const folder of ['algo-practice', 'most-solved', 'pattern-practice']) {
      const filename = path.join(data, folder, 'lessons', step.source + '.json');
      if (existsSync(filename)) return read(filename);
    }
    throw new Error('Unknown Algo Practice lesson ' + step.source);
  }
  return read(path.join(data, 'daily-questions/skills', step.slug + '.json'));
}

module.exports = { preparationDocument };
