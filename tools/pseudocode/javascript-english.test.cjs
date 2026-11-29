const {test} = require('node:test');
const assert = require('node:assert/strict');
const {translate} = require('./javascript-english.cjs');

test('a DFS keeps its helper, two early exits, and the recursive result at the correct depths', () => {
  const english = translate(`function ways(n) {
    function count(remaining) {
      if (remaining < 0) return 0;
      if (remaining === 0) return 1;
      return count(remaining - 1) + count(remaining - 2);
    }
    return count(n);
  }`);
  assert.deepEqual(english.split('\n'), [
    'FUNCTION ways(n)',
    '    FUNCTION count(remaining)',
    '        If remaining is less than 0:',
    '            Return 0',
    '        If remaining equals 0:',
    '            Return 1',
    '        Return the sum of the result of count with remaining minus 1 and the result of count with remaining minus 2',
    '    Return the result of count with n',
  ]);
});

test('descending bounded and ascending unbounded passes keep their inclusive bounds and computed indexes', () => {
  const english = translate(`function update(dp, w, v, budget) {
    for (let c = budget; c >= w; c--) dp[c] = Math.max(dp[c], dp[c-w] + v);
    for (let c = w; c <= budget; c++) dp[c] = Math.max(dp[c], dp[c-w] + 1);
    return dp[budget];
  }`);
  assert.match(english,/For c from budget down through w:\n        Set the entry in dp at c to the greater of the entry in dp at c and the sum of the entry in dp at \(c minus w\) and v/);
  assert.match(english,/For c from w up through budget:\n        Set the entry in dp at c to the greater of the entry in dp at c and the sum of the entry in dp at \(c minus w\) and 1/);
});

test('plain English distinguishes membership, empty collections, and fallback lookups', () => {
  const english = translate(`function visit(stack, seen, counts) {
    while (stack.length) {
      const next = stack.pop();
      if (!seen.has(next)) counts.set(next, (counts.get(next) || 0) + 1);
    }
  }`);
  assert.match(english,/While stack is not empty:/);
  assert.match(english,/Set next to the item removed from the end of stack/);
  assert.match(english,/If seen does not contain next:\n            Store \(the value stored under next in counts or zero if unset or empty\) plus 1 under next in counts/);
});

test('a block callback retains every branch directly beneath its owner', () => {
  const english = translate(`function project(rows) {
    const values = rows.map(row => {
      if (row.length === 0) return 0;
      return row[0];
    });
    return values;
  }`);
  assert.match(english,/Set values to a list built by applying rule 1 to each entry of rows\n        FUNCTION rule 1\(row\)\n            If the length of row equals 0:\n                Return 0\n            Return the entry in row at 0\n    Return values/);
});

test('classes, destructuring, postincrement and nonstandard for loops preserve effects', () => {
  const english = translate(`class PairHeap {
    step(a, b, rows) {
      [a, b] = [b, a];
      for (let i = 1; i < rows.length; i *= 2) {
        if (!rows[i]) continue;
        rows[i].value = this.count++;
      }
    }
  }`);
  assert.match(english,/CLASS PairHeap\n    FUNCTION step\(a, b, rows\)\n        Swap a and b/);
  assert.match(english,/setting i to i times 2 after each pass/);
  assert.match(english,/Move to the next iteration/);
  assert.match(english,/the value of this object’s count before increasing it by one/);
});
