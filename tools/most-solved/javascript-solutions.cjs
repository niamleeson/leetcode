// JavaScript counterparts for ranked algorithm problems whose catalog entry lacks JS and TS.
module.exports = {
  405: function toHex(num) {
    if (num === 0) return '0';
    const digits = '0123456789abcdef';
    let result = '';
    for (let shift = 28; shift >= 0; shift -= 4) {
      const digit = (num >>> shift) & 15;
      if (result || digit !== 0) result += digits[digit];
    }
    return result;
  },
  414: function thirdMax(nums) {
    let first = -Infinity, second = -Infinity, third = -Infinity;
    for (const x of nums) {
      if (x === first || x === second || x === third) continue;
      if (x > first) {
        third = second;
        second = first;
        first = x;
      } else if (x > second) {
        third = second;
        second = x;
      } else if (x > third) {
        third = x;
      }
    }
    return third === -Infinity ? first : third;
  },
  500: function findWords(words) {
    const rows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
    return words.filter(word => {
      const letters = [...word.toLowerCase()];
      return rows.some(row => letters.every(letter => row.includes(letter)));
    });
  },
  697: function findShortestSubArray(nums) {
    const counts = new Map(), first = new Map();
    let degree = 0, best = nums.length;
    for (let i = 0; i < nums.length; i++) {
      const x = nums[i];
      if (!first.has(x)) first.set(x, i);
      const count = (counts.get(x) || 0) + 1;
      counts.set(x, count);
      const span = i - first.get(x) + 1;
      if (count > degree) {
        degree = count;
        best = span;
      } else if (count === degree) {
        best = Math.min(best, span);
      }
    }
    return best;
  },
  2115: function findAllRecipes(recipes, ingredients, supplies) {
    const waiting = new Map(), remaining = new Map();
    for (let i = 0; i < recipes.length; i++) {
      remaining.set(recipes[i], ingredients[i].length);
      for (const item of ingredients[i]) {
        if (!waiting.has(item)) waiting.set(item, []);
        waiting.get(item).push(recipes[i]);
      }
    }
    const ready = [...supplies], cooked = [];
    for (let i = 0; i < ready.length; i++) {
      for (const recipe of waiting.get(ready[i]) || []) {
        const left = remaining.get(recipe) - 1;
        remaining.set(recipe, left);
        if (left === 0) {
          ready.push(recipe);
          cooked.push(recipe);
        }
      }
    }
    return cooked;
  },
  2685: function countCompleteComponents(n, edges) {
    const graph = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) {
      graph[a].push(b);
      graph[b].push(a);
    }
    const seen = new Set();
    let complete = 0;
    for (let start = 0; start < n; start++) {
      if (seen.has(start)) continue;
      const stack = [start];
      seen.add(start);
      let nodes = 0, degreeSum = 0;
      while (stack.length) {
        const v = stack.pop();
        nodes++;
        degreeSum += graph[v].length;
        for (const next of graph[v]) {
          if (!seen.has(next)) {
            seen.add(next);
            stack.push(next);
          }
        }
      }
      if (degreeSum === nodes * (nodes - 1)) complete++;
    }
    return complete;
  },
  1089: function duplicateZeros(arr) {
    let write = arr.length - 1;
    for (const x of arr) if (x === 0) write++;
    for (let read = arr.length - 1; read >= 0; read--) {
      const x = arr[read];
      if (write < arr.length) arr[write] = x;
      write--;
      if (x === 0) {
        if (write < arr.length) arr[write] = 0;
        write--;
      }
    }
  },
  950: function deckRevealedIncreasing(deck) {
    const cards = [...deck].sort((a, b) => b - a);
    const n = cards.length, ring = Array(n);
    let head = 0, size = 0;
    for (const card of cards) {
      if (size > 0) {
        const tail = (head + size - 1) % n;
        head = (head - 1 + n) % n;
        ring[head] = ring[tail];
      }
      head = (head - 1 + n) % n;
      ring[head] = card;
      size++;
    }
    return ring.slice(head).concat(ring.slice(0, head));
  },
  501: function findMode(root) {
    const stack = [];
    let node = root, prev, run = 0, best = 0, modes = [];
    while (node || stack.length) {
      while (node) {
        stack.push(node);
        node = node.left;
      }
      node = stack.pop();
      run = node.val === prev ? run + 1 : 1;
      if (run > best) {
        best = run;
        modes = [node.val];
      } else if (run === best) {
        modes.push(node.val);
      }
      prev = node.val;
      node = node.right;
    }
    return modes;
  },
  1372: function longestZigZag(root) {
    const stack = [[root, 0, 0]];
    let best = 0;
    while (stack.length) {
      const [node, left, right] = stack.pop();
      best = Math.max(best, left, right);
      if (node.left) stack.push([node.left, right + 1, 0]);
      if (node.right) stack.push([node.right, 0, left + 1]);
    }
    return best;
  },
  398: class Solution {
    constructor(nums) { this.nums = nums; }
    pick(target) {
      let count = 0, chosen = -1;
      for (let i = 0; i < this.nums.length; i++) {
        if (this.nums[i] !== target) continue;
        count++;
        if (Math.floor(Math.random() * count) === 0) chosen = i;
      }
      return chosen;
    }
  },
  650: function minSteps(n) {
    const memo = new Map([[1, 0]]);
    function dfs(size) {
      if (memo.has(size)) return memo.get(size);
      let best = size;
      for (let copies = 2; copies * copies <= size; copies++) {
        if (size % copies === 0) {
          best = Math.min(best, dfs(size / copies) + copies);
        }
      }
      memo.set(size, best);
      return best;
    }
    return dfs(n);
  },
  811: function subdomainVisits(cpdomains) {
    const counts = new Map();
    for (const entry of cpdomains) {
      const [visits, domain] = entry.split(' ');
      const labels = domain.split('.');
      for (let i = 0; i < labels.length; i++) {
        const suffix = labels.slice(i).join('.');
        counts.set(suffix, (counts.get(suffix) || 0) + Number(visits));
      }
    }
    return Array.from(counts, ([domain, visits]) => visits + ' ' + domain);
  },
  1816: function truncateSentence(s, k) {
    return s.split(' ').slice(0, k).join(' ');
  },
  284: class PeekingIterator {
    constructor(iterator) {
      this.iterator = iterator;
      this.buffered = false;
    }
    peek() {
      if (!this.buffered) {
        this.value = this.iterator.next();
        this.buffered = true;
      }
      return this.value;
    }
    next() {
      if (!this.buffered) return this.iterator.next();
      this.buffered = false;
      return this.value;
    }
    hasNext() {
      return this.buffered || this.iterator.hasNext();
    }
  },
};
