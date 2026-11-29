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
  assert.match(english,/For c from budget down through w:\n        For c, keep the larger of its saved answer and the alternative that spends w and adds v to the answer for the remaining amount/);
  assert.match(english,/For c from w up through budget:\n        For c, keep the larger of its saved answer and the alternative that spends w and adds 1 to the answer for the remaining amount/);
});

test('plain English distinguishes membership, empty collections, and fallback lookups', () => {
  const english = translate(`function visit(stack, seen, counts) {
    while (stack.length) {
      const next = stack.pop();
      if (!seen.has(next)) counts.set(next, (counts.get(next) || 0) + 1);
    }
  }`);
  assert.match(english,/While stack is not empty:/);
  assert.match(english,/Remove the next item from the top of stack and call it next/);
  assert.match(english,/If next has yet to be marked in seen:\n            Count one more occurrence of next in counts, starting at zero for a new key/);
});

test('a block callback retains every branch directly beneath its owner', () => {
  const english = translate(`function project(rows) {
    const values = rows.map(row => {
      if (row.length === 0) return 0;
      return row[0];
    });
    return values;
  }`);
  assert.match(english,/Set values to a list built by applying rule 1 to each entry of rows\n        FUNCTION rule 1\(row\)\n            If row is empty:\n                Return 0\n            Return the first entry of row\n    Return values/);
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

test('a record-breaking window is a decision about the substring being studied', () => {
  const english = translate(`function longest(s) {
    let left = 0, maxLen = 0;
    for (let right = 0; right < s.length; right++) {
      const windowLength = right - left + 1;
      if (windowLength > maxLen) maxLen = windowLength;
    }
    return maxLen;
  }`);
  assert.match(english, /Scan s from first to last/);
  assert.match(english, /Count every position currently in the window, including both ends/);
  assert.match(english, /If this window is longer than the best window found so far:\n            Save its length as the new best/);
  assert.doesNotMatch(english, /minus|plus/);
});

test('binary search differentiates crossing the middle from retaining it', () => {
  const english = translate(`function search(lo,hi,items,target) {
    while (lo < hi) {
      const mid = lo + Math.floor((hi - lo) / 2);
      if (items[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }`);
  assert.match(english, /lower middle position between lo and hi/);
  assert.match(english, /strictly to the right of the middle position/);
  assert.match(english, /Keep the middle position as the new hi boundary/);
  const unrelated = translate('function half(a,b) { return a - b + 1; }');
  assert.doesNotMatch(unrelated, /window|positions|middle/);
});

test('cache hits reuse a stored subproblem answer and state writes preserve the key', () => {
  const english = translate(`function solve(k, memo) {
    if (memo.has(k)) return memo.get(k);
    const result = k * k;
    memo.set(k, result);
    return result;
  }`);
  assert.match(english, /If an answer is already saved in memo for k:\n        Reuse the saved answer in memo for k/);
  assert.match(english, /Save result in memo as the answer for k/);
});

test('a different source key, a repeated effectful lookup, or a missing fallback is not a frequency update', () => {
  const english = translate(`function update(map, k, j, next) {
    map.set(k, (map.get(j) || 0) + 1);
    map.set(next(), (map.get(next()) || 0) + 1);
    map.set(k, map.get(k) + 1);
    map.set(k, (map.get(k) || 0) + 1);
  }`);
  assert.equal(english.match(/Count one more occurrence/g).length, 1);
  assert.equal(english.match(/result of next/g).length, 2);
});

test('only local plain prose accompanies the action it explains', () => {
  const english = translate(`function flip(root) {
    // Swap the children before exploring either subtree.
    const temp = root.left;
    // dp[i] = root.right
    root.left = root.right;
    root.right = temp;
    return root;
  }`);
  assert.match(english, /Swap the children before exploring either subtree/);
  assert.doesNotMatch(english, /dp\[i\]/);
});

test('the shared heap teaches priority decisions and a changed class follows its own implementation', () => {
  require('../walkthroughs/load.cjs');
  const {minHeapJavascript} = require('../../src/data/solutions/heap-code.ts');
  const english = translate(minHeapJavascript);
  assert.match(english, /If the parent comes first or ties, stop moving the new value/);
  assert.match(english, /If the right child exists and outranks the choice so far/);
  assert.match(english, /Return the original root/);
  const custom = translate('class MinHeap { front() { return 98; } }');
  assert.match(custom, /Return 98/);
  assert.doesNotMatch(custom, /enqueue|wins|priority rule/);
});

test('a source-defined DP state explains what the entry answers in words', () => {
  const english = translate(`function solve(s) {
    // dp[i] = true if s[0..i-1] can be formed by concatenating dictionary words
    const dp = Array(s.length + 1).fill(false);
    return dp;
  }`);
  assert.match(english, /Use dp at i to track whether the first i entries of s can be formed by concatenating dictionary words/);
  assert.doesNotMatch(english, /dp\[i\]|i-1/);
});

test('adjacent cells and list positions preserve direction and distinguish arbitrary arithmetic', () => {
  const english = translate(`function neighbors(grid, r, c, a, i, offset, key) {
    const above = grid[r-1][c];
    const diagonal = grid[r+1][c-1];
    const next = a[i+1], previous = a[i-1];
    return a[key - offset];
  }`);
  assert.match(english, /cell directly above row r, column c in grid/);
  assert.match(english, /diagonally below and to the left of row r, column c in grid/);
  assert.match(english, /just after position i in a/);
  assert.match(english, /just before position i in a/);
  assert.match(english, /key minus offset/);
});

test('one-use flags are explained with their branch and later uses keep the binding', () => {
  const input = `function scan(grid,r,c) {
    const above = r > 0 && grid[r-1][c] === 1;
    if (above) return 1;
    return 0;
  }`;
  const english = translate(input);
  assert.match(english, /If r is greater than 0 and the cell directly above/);
  assert.doesNotMatch(english, /Set above to|If above:/);
  assert.match(translate(input.replace('return 0;', 'return above;')), /Set above to whether/);
});

test('lookup projections, filtered counts, and array copies describe their output', () => {
  const english = translate(`function project(nums,rank,records) {
    // Sort a copy of the array
    const sorted = [...nums].sort((a,b) => a-b);
    const count = records.filter(v => v === 4).length;
    const names = records.map(entry => entry.name);
    const positions = records.map((entry, i) => i);
    return nums.map(num => rank.get(num));
  }`);
  assert.match(english, /a copy of nums sorted from smallest to largest/);
  assert.doesNotMatch(english, /Sort a copy of the array|sorted in place/);
  assert.match(english, /number of entries in records equal to 4/);
  assert.match(english, /name field from each entry of records, in order/);
  assert.match(english, /for each entry at position i in records, include i/);
  assert.match(english, /rank of each value in nums, looked up in the original order/);
});

test('merge a locally documented contribution and its reason while retaining the actual guard and amount', () => {
  const english = translate(`function count(grid,r,c,edges) {
    // Each land cell contributes 4 edges
    edges += 4;
    // If a land cell is directly above, the cells share an edge — subtract 2
    const above = r > 0 && grid[r-1][c] === 1;
    if (above) edges -= 2;
    return edges;
  }`);
  assert.match(english, /Add 4 edges to edges for this land cell/);
  assert.match(english, /If r is greater than 0 and the cell directly above.*:\n        Subtract 2 from edges because the cells share an edge/);
  assert.doesNotMatch(english, /Each land cell contributes|If a land cell is directly above/);
});
