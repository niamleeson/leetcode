const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { root } = require('../walkthroughs/load.cjs');
const { solutionFiles } = require('../../src/data/solutions/manifest.ts');

function publishedSolution(id) {
  return JSON.parse(fs.readFileSync(path.join(root, 'public/solutions', solutionFiles[id]), 'utf8'));
}

test('both published sliding-window explanations teach the duplicate and best-length decisions', () => {
  const { englishPseudocode } = publishedSolution(3);
  for (const language of ['javascript', 'python']) {
    const text = englishPseudocode[language];
    assert.match(text, /While the new character is already in the window:\n +Remove the leftmost character/);
    assert.match(text, /Add the new character to the window\n +If this window is longer.*:\n +Save its length/);
    assert.doesNotMatch(text, /right (?:index )?minus (?:the )?left|right\s*-\s*left/i);
  }
});

test('the published address example brackets periods and preserves digits', () => {
  const { jsCode } = publishedSolution(1108);
  assert.equal(vm.runInNewContext(jsCode + "\ndefangIPaddr('255.10.0.1')"), '255[.]10[.]0[.]1');
});
