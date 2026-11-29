// Build-time only. Interpret the syntax tree so branches and nested functions
// remain attached to the statement that owns them. Unsupported syntax fails the build.
const { parse } = require('@babel/parser');
const { createHash } = require('node:crypto');

const comparisons = { '===': 'equals', '==': 'equals', '!==': 'differs from', '!=': 'differs from', '<': 'is less than', '<=': 'is at most', '>': 'is greater than', '>=': 'is at least', in: 'is a key in', instanceof: 'is an instance of' };
const arithmetic = { '+': 'plus', '-': 'minus', '*': 'times', '/': 'divided by', '**': 'raised to the power of', '&': 'bitwise AND', '|': 'bitwise OR', '^': 'bitwise XOR', '<<': 'shifted left by', '>>': 'shifted right by', '>>>': 'shifted right with zero fill by' };
const isFunction = n => n && ['FunctionExpression', 'ArrowFunctionExpression', 'FunctionDeclaration'].includes(n.type);
const upper = s => s.charAt(0).toUpperCase() + s.slice(1);
const words = s => s.replace(/^_+(?=\w)/, '').replace(/([a-z\d])([A-Z])/g,'$1 $2').replace(/_/g, ' ').toLowerCase() || s;
const series = (values, join = 'and') => values.length < 2 ? values.join('') : values.slice(0, -1).join(', ') + ` ${join} ` + values.at(-1);
const literal = (node, value) => node?.type === 'NumericLiteral' && node.value === value;
const named = (node, name) => node?.type === 'Identifier' && node.name === name;
const propName = node => ['MemberExpression','OptionalMemberExpression'].includes(node?.type) && !node.computed ? node.property.name : undefined;
const comparison = n => n?.type === 'BinaryExpression' && Object.hasOwn(comparisons, n.operator);
const isTest = n => comparison(n) || n?.type === 'BooleanLiteral' || n?.type === 'UnaryExpression' && n.operator === '!' || ['has','includes','isEmpty','every','isInteger','startsWith','test'].includes(propName(n?.callee)) || n?.type === 'LogicalExpression' && isTest(n.left) && isTest(n.right);
const simple = n => ['Identifier','NumericLiteral','BigIntLiteral','StringLiteral','BooleanLiteral','ThisExpression'].includes(n?.type);
const textValue = v => v === '' ? 'an empty string' : v === '\n' ? 'a newline' : v === '\t' ? 'a tab' : `“${v.replaceAll('\n','↵')}”`;
const unsupported = n => { throw new Error(`Missing English translation for ${n.type} at line ${n.loc?.start.line ?? '?'}`); };

// Match only references that can be read twice without evaluating a call or
// increment. Identical-looking calls need not pick the same key or array slot.
function sameRead(a, b) {
  if (!a || a.type !== b?.type) return false;
  if (a.type === 'Identifier') return a.name === b.name;
  if (a.type === 'ThisExpression') return true;
  if (a.type === 'NumericLiteral' || a.type === 'StringLiteral') return a.value === b.value;
  return a.type === 'MemberExpression' && a.computed === b.computed &&
    sameRead(a.object, b.object) && sameRead(a.property, b.property);
}
const nameOf = n => n?.type === 'Identifier' ? n.name : propName(n);
const lowNames = new Set(['left', 'lo', 'low', 'l', 'start']);
const highNames = new Set(['right', 'hi', 'high', 'r', 'end']);
const bounds = (lo, hi) => lowNames.has(lo?.name) && highNames.has(hi?.name);
const isMid = n => ['mid', 'middle', 'midpoint'].includes(n?.name);
const isBinary = (n, op) => n?.type === 'BinaryExpression' && n.operator === op;
const isSpan = n => isBinary(n, '-') && bounds(n.right, n.left);
const isLength = n => propName(n) === 'length';
const lastIndex = n => isBinary(n, '-') && isLength(n.left) && literal(n.right, 1);
const isMemo = n => /^(?:memo(?:ization)?)$/i.test(nameOf(n));
const isVisited = n => /^(?:seen|visited|used)$/i.test(nameOf(n));
const isStack = n => /stack$/i.test(nameOf(n));
const isQueue = n => /^(?:q|queue)$|Queue$/.test(nameOf(n));
const isCounts = n => /(?:freq|count)/i.test(nameOf(n));
const isMath = (n, method) => n?.type === 'CallExpression' && propName(n.callee) === method && named(n.callee.object, 'Math');
const callTo = (n, method) => n?.type === 'CallExpression' && propName(n.callee) === method;
const isPointer = n => ['left', 'right', 'lo', 'hi', 'low', 'high'].includes(n?.name);
const oneStep = (n, sign) => isBinary(n, sign) && literal(n.right, 1);
function adjacentIndex(node) {
  if (!(oneStep(node, '+') || oneStep(node, '-')) || node.left.type !== 'Identifier') return;
  return { anchor: node.left, direction: node.operator === '+' ? 1 : -1 };
}
function gridPosition(row, column) {
  const r = adjacentIndex(row), c = adjacentIndex(column);
  const rowName = (r?.anchor || row)?.name, colName = (c?.anchor || column)?.name;
  const rowCol = /^(?:r|row|nr|nextRow|startRow|endRow)$/.test(rowName) && /^(?:c|col|column|nc|nextCol|startCol|endCol)$/.test(colName);
  if (!rowCol && !(rowName === 'i' && colName === 'j')) return;
  const anchor = `row ${words(rowName)}, column ${words(colName)}`;
  if (!r && !c) return 'the cell at ' + anchor;
  const vertical = r && (r.direction === 1 ? 'below' : 'above');
  const horizontal = c && (c.direction === 1 ? 'to the right of' : 'to the left of');
  if (r && c) return `the cell diagonally ${vertical} and ${horizontal} ${anchor}`;
  return `the cell directly ${vertical || horizontal} ${anchor}`;
}
function mentions(node, name) {
  if (!node || typeof node !== 'object') return false;
  if (Array.isArray(node)) return node.some(n => mentions(n, name));
  if (node.type === 'Identifier') return node.name === name;
  return Object.values(node).some(child => (child?.type || Array.isArray(child)) && mentions(child, name));
}
function cloneSource(node) {
  if (node?.type === 'ArrayExpression' && node.elements.length === 1 && node.elements[0]?.type === 'SpreadElement') return node.elements[0].argument;
  if (callTo(node,'slice') && !node.arguments.length) return node.callee.object;
}
function middlePair(n) {
  if (!isBinary(n, '+')) return false;
  return bounds(n.left, n.right) || bounds(n.right, n.left);
}
function collectionPurpose(node) {
  const name = nameOf(node);
  if (isMemo(node)) return 'answers to previously solved states';
  if (name === 'visited') return 'which entries have already been visited';
  if (name === 'seen') return 'which entries have appeared so far';
  if (name === 'tried') return 'which choices have already been tried';
  if (name === 'used') return 'which entries are already in use';
  if (name === 'charSet') return 'which characters are present';
  if (isCounts(node)) return 'the counts for individual entries';
}
function numericDescription(node) {
  const name = nameOf(node);
  if (!name) return;
  if (/^(?:max|min)(?:Len|Length)$/.test(name)) return name.startsWith('max') ? 'the longest length found so far' : 'the shortest length found so far';
  if (/^(?:max|min)[A-Z]/.test(name)) return 'the ' + (name.startsWith('max') ? 'highest ' : 'lowest ') + words(name.slice(3)) + ' found so far';
  if (/^best[A-Z]/.test(name)) return 'the best ' + words(name.slice(4)) + ' found so far';
  if (name === 'best') return 'the best result found so far';
}
// Many source solutions describe why a block exists. Reuse prose attached
// to that block, leaving formulas, fragments, and language syntax to the AST.
function stateDefinition(comment) {
  const match = comment.match(/^(\w+)((?:\[\w+\])*) = (.+)$/);
  if (!match) return '';
  const [, name, subscripts, meaning] = match;
  const state = [...subscripts.matchAll(/\[(\w+)\]/g)].map(part => part[1]);
  let description = meaning
    .replace(/(\w+)\[0\.\.(\w+)-1\]/g, 'the first $2 entries of $1')
    .replace(/(\w+)\[0\.\.(\w+)\]/g, 'the prefix of $1 through position $2')
    .replace(/(\w+)\[(\w+)\.\.(\w+)\]/g, 'the range in $1 from $2 through $3')
    .replace(/^(?:true means|true if) /, 'whether ')
    .replace(/^min /, 'minimum ').replace(/^max /, 'maximum ');
  if (!/^(?:how many|whether|number|length|side length|size|ways|minimum|maximum|smallest|largest|sum|set|list|max-heap|min-heap|the |best |longest |shortest |count |cost |distance |difference |product )/i.test(description)) return '';
  if (/[{}\[\]=<>;*|&+^`]|\w[-/]\w|\w\(\w|\w\.\w/.test(description)) return '';
  if (!/^(?:whether|how many|the |ways |min-heap|max-heap)/i.test(description)) description = 'the ' + description;
  return `Use ${words(name)}${state.length ? ' at ' + series(state) : ''} to track ${description}`;
}

function purposeComment(node) {
  const comments = (node.leadingComments || []).filter(c =>
    c.type === 'CommentLine' && c.loc.start.column === node.loc.start.column);
  if (!comments.length || comments.at(-1).loc.end.line + 1 !== node.loc.start.line) return '';
  let start = comments.length - 1;
  while (start && comments[start - 1].loc.end.line + 1 === comments[start].loc.start.line) start--;
  const parts = comments.slice(start).map(c => c.value.trim());
  const definitions = parts.map(stateDefinition).filter(Boolean);
  if (definitions.length) return definitions.join('\n');
  const prose = parts.join(' ')
    .replace(/^(?:step|phase|pass) \d+[.:) -]+/i, '').trim();
  if (prose.length < 12 || prose.length > 200 || !/[a-z] [a-z]/i.test(prose) ||
      /[`{}\[\]=<>;*|&+^@#]|\w\(\w|\w\.\w|\w \/ \w|\b[a-z]+ - [a-z]+\b|\.\.|(?:^| )(?:TODO|FIXME|eslint|typeof|undefined|null|const|let|var|function\()\b|[-–—:,]$/i.test(prose)) return '';
  // A broad instruction that only announces the following test adds a step
  // without explaining its purpose. The actual guard is more precise.
  const operation = node.type === 'ExpressionStatement' ? node.expression : node.type === 'ReturnStatement' ? node.argument : node.declarations?.[0]?.init;
  if (callTo(operation,'map') && /^map each .* to (?:its|their) rank \(count of smaller elements\)$/i.test(prose)) return 'A rank counts how many elements are smaller';
  if (callTo(operation,'push') && /^(?:add|append|push|record|save) (?:the |this |current )*(?:value|number|entry|result|answer) (?:in|to|on) (?:the |our )?(?:output|results?|answers?|stack|queue)\.?$/i.test(prose)) return '';
  if (callTo(operation,'reverse') && /^reverse (?:the |this |each )?(?:list|row|result|array|words)(?: in place)?\.?$/i.test(prose)) return '';
  if (callTo(operation,'sort') && /^(?:sort|make) (?:a )?(?:sorted )?copy(?: of (?:the |this )?(?:array|list|input|numbers))?\.?$/i.test(prose)) return '';
  if (callTo(operation,'add') && isVisited(operation.callee.object) && /^(?:remember|mark|record|add) (?:this|the current) (?:number|value|element|node|entry)(?: as (?:seen|visited|used))?\.?$/i.test(prose)) return '';
  if (/^(?:check (?:if|whether)|now |for (?:each|every) |set holds |return (?:true|false) if |initialize (?:an? |the )?(?:empty |new )?(?:array|set|map|stack|queue)\b)/i.test(prose)) return '';
  // Filter inline expressions and operators even when they share a comment with prose.
  if (/\w[-+*/%]\w|\w[-+*/%]\d|\w\.\w|\b(?:NaN|Infinity)\b|\d\s*[-+*/%]\s*\d|\w \^ \w|\+\+|--|=>|->|\w+\(\)|(?:^|\s)\w+ \/ \w+/.test(prose)) return '';
  return upper(prose.replace(/\.$/, ''));
}

// The same heap implementation is embedded at the start of several solutions.
// Tie its reviewed explanation to that exact class, never just the class name.
const heapClasses = {
  ca0213e6acdbdf0512611acfab3832326c903c7e6980301ad92d32b3b09a3fb8: `CLASS MinHeap
    FUNCTION create the heap(priority rule)
        Start with an empty list and remember how to compare entries. By default, smaller numbers come first

    FUNCTION size()
        Return the number of stored entries
    FUNCTION is empty()
        Return whether the heap contains no entries
    FUNCTION front()
        Read the highest-priority entry at the root

    FUNCTION enqueue(value)
        Add the value at the end and start at its position
        While it has a parent:
            Find its parent and compare their priorities
            If the parent comes first or ties, stop moving the new value
            Otherwise, swap them and continue from the parent’s position

    FUNCTION dequeue()
        If the heap is empty, return no value
        Save the root for the caller and remove the last entry
        If entries remain:
            Put that last entry at the root and start there
            Repeat:
                Consider the current entry and its left and right children
                Start with the current entry as the best candidate
                If the left child exists and has higher priority, choose it
                If the right child exists and outranks the choice so far, choose it instead
                If the current entry still wins, stop
                Swap with the chosen child and continue from that child’s position
        Return the original root`,
  '7328bede4aaf5a9e657797b4da935c076bf7bd913f39d28f7dd447aa96ac19f2': `CLASS MinHeap
    FUNCTION create the heap()
        Start with an empty list of entries, ordered by the distance in each entry’s first field
    FUNCTION read the size()
        Return the number of entries

    FUNCTION push(value)
        Add the value at the end and start at its position
        While it has a parent:
            Find its parent
            If the parent’s distance is at most the new entry’s distance, stop
            Swap them and keep moving the new entry up from the parent’s position

    FUNCTION pop()
        If there are no entries, return no value
        Save the root, which has the smallest distance, and remove the last entry
        If entries remain:
            Move that last entry to the root and start there
            Repeat:
                Start with the current entry as the smallest
                If the left child exists and has a smaller distance, choose it
                If the right child exists and has a smaller distance than the choice so far, choose it
                If the current entry still has the smallest distance, stop
                Swap with the chosen child and continue at that child’s position
        Return the saved minimum`,
};

class Writer {
  constructor(source) { this.source = source; this.lines = []; this.rules = []; this.ruleCount = 0; }
  line(depth, text) {
    this.lines.push('    '.repeat(depth) + text);
    // Keep a callback's actual statements directly under the line that uses it.
    const rules = this.rules.splice(0);
    for (const {name, node} of rules) this.fn(node, name, depth + 1);
  }
  body(node, depth) { this.statements(node.type === 'BlockStatement' ? node.body : [node], depth); }
  statements(nodes, depth) {
    let prev;
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (prev && n.loc.start.line > prev.loc.end.line + 1 && this.lines.at(-1)) this.lines.push('');
      const purpose = purposeComment(n);
      const action = n.expression;
      const contribution = purpose.match(/^Each (.+?) contributes (\d+) ([a-z]+)$/i);
      if (contribution && action?.operator === '+=' && literal(action.right,Number(contribution[2]))) {
        this.line(depth,`Add ${contribution[2]} ${contribution[3]} to ${this.expr(action.left)} for this ${contribution[1]}`);
        prev = n;
        continue;
      }
      // A one-use named test and its immediately following branch represent
      // one decision. Keep the binding if any other statement needs its name.
      const test = n.type === 'VariableDeclaration' && n.kind === 'const' && n.declarations.length === 1 && n.declarations[0];
      const branch = nodes[i+1];
      if (test && test.id.type === 'Identifier' && isTest(test.init) && branch?.type === 'IfStatement' &&
          sameRead(test.id,branch.test) && !mentions(branch.consequent,test.id.name) && !mentions(branch.alternate,test.id.name) &&
          !nodes.some((other,j) => j !== i && j !== i+1 && mentions(other,test.id.name))) {
        const effect = branch.consequent.type === 'BlockStatement' && branch.consequent.body.length === 1 ? branch.consequent.body[0].expression : branch.consequent.expression;
        const reason = purpose.match(/^If .+?, (.+?)\s+[—–]\s+(add|subtract) (\d+)$/i);
        if (reason && effect?.operator === (reason[2].toLowerCase() === 'add' ? '+=' : '-=') && literal(effect.right, Number(reason[3])) && !branch.alternate) {
          this.line(depth,`If ${this.condition(test.init)}:`);
          this.action(effect,depth+1);
          this.lines[this.lines.length-1] += ' because ' + reason[1];
        } else {
          if (purpose) for (const line of purpose.split('\n')) this.line(depth,line);
          this.branch({...branch, test: test.init},depth);
        }
        prev = branch;
        i++;
      } else {
        if (purpose) for (const line of purpose.split('\n')) this.line(depth,line);
        this.stmt(n, depth);
        prev = n;
      }
    }
  }
  fn(n, name, depth) {
    const params = n.params.map(p => this.expr(p)).join(', ');
    const prefix = n.async ? 'ASYNCHRONOUS FUNCTION' : n.generator ? 'GENERATOR' : 'FUNCTION';
    this.line(depth, `${prefix} ${name}(${params})`);
    if (n.body.type === 'BlockStatement') this.body(n.body, depth + 1);
    else this.line(depth + 1, `Return ${this.expr(n.body)}`);
  }
  rule(node) {
    if (node.body.type !== 'BlockStatement') {
      const params = node.params.map(p => this.expr(p));
      return `the rule ${params.length ? 'taking ' + series(params) + ' and ' : ''}returning ${this.expr(node.body)}`;
    }
    const name = `rule ${++this.ruleCount}`;
    this.rules.push({name,node});
    return name;
  }
  id(n) {
    if (n.name === 'Infinity') return 'infinity';
    if (n.name === 'undefined') return 'no value';
    if (n.name === 'NaN') return 'an invalid number';
    return /^[a-z][a-zA-Z0-9]*[A-Z_]/.test(n.name) || /^[a-z][a-z0-9]*_/.test(n.name) ? words(n.name) : n.name;
  }
  member(n) {
    const prop = propName(n);
    if (!n.computed) {
      if (prop === 'length' && callTo(n.object,'filter')) {
        const fn = n.object.arguments[0];
        if (isFunction(fn) && fn.body.type !== 'BlockStatement') {
          const source = this.expr(n.object.callee.object);
          if (fn.params.length === 1 && fn.params[0].type === 'Identifier' && fn.body.type === 'BinaryExpression' && sameRead(fn.body.left,fn.params[0]) && !mentions(fn.body.right,fn.params[0].name) && ['===','==','!==','!='].includes(fn.body.operator)) {
            return `the number of entries in ${source} ${fn.body.operator.startsWith('!') ? 'different from' : 'equal to'} ${this.expr(fn.body.right)}`;
          }
          return `the number of ${this.eachEntry(source,fn,true)} for which ${this.condition(fn.body)}`;
        }
      }
      const obj = this.expr(n.object);
      if (prop === 'length') return `the length of ${obj}`;
      if (prop === 'size') return `the size of ${obj}`;
      if (prop === 'val') return `the value in ${obj}`;
      if (prop === 'next') return `the node after ${obj}`;
      if (prop === 'left' || prop === 'right') return `${obj}’s ${prop}`;
      if (prop === 'prototype') return `the ${obj} type`;
      if (n.object.type === 'ThisExpression') return `this object’s ${prop}`;
      return `${obj}’s ${n.property.name}`;
    }
    if (n.object.type === 'MemberExpression' && n.object.computed) {
      const cell = gridPosition(n.object.property,n.property);
      if (cell) return `${cell} in ${this.expr(n.object.object)}`;
    }
    const adjacent = adjacentIndex(n.property);
    if (adjacent && /^(?:i|j|k|index|idx|left|right|pos|position|day)$/.test(adjacent.anchor.name)) {
      return `the entry just ${adjacent.direction === 1 ? 'after' : 'before'} position ${this.expr(adjacent.anchor)} in ${this.expr(n.object)}`;
    }
    if (lastIndex(n.property) && sameRead(n.object, n.property.left.object)) {
      return isStack(n.object) ? `the top item on ${this.expr(n.object)}` : `the last entry of ${this.expr(n.object)}`;
    }
    if (literal(n.property, 0)) return `the first entry of ${this.expr(n.object)}`;
    const indices = []; let parent = n;
    while (['MemberExpression','OptionalMemberExpression'].includes(parent?.type) && parent.computed) {
      const key = this.expr(parent.property);
      indices.unshift(simple(parent.property) ? key : `(${key})`);
      parent = parent.object;
    }
    const base = this.expr(parent);
    return `the entry in ${simple(parent) || parent.type === 'MemberExpression' ? base : '(' + base + ')'} at ${series(indices, 'then')}`;
  }
  pattern(n) {
    return n.elements.map((v,i) => v ? this.expr(v) : `the unused entry at position ${i}`).join(', ');
  }
  condition(n) {
    if (n.type === 'CallExpression' && ['dfs','backtrack'].includes(nameOf(n.callee))) {
      const args = n.arguments.map(a => this.expr(a));
      return `exploring ${series(args) || 'the current state'} succeeds`;
    }
    if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && /^(?:is|can|has)[A-Z]/.test(n.callee.name)) {
      return `the ${words(n.callee.name)} check succeeds${n.arguments.length ? ' for ' + series(n.arguments.map(a => this.expr(a))) : ''}`;
    }
    if (callTo(n, 'has') && isMemo(n.callee.object)) return `an answer is already saved in ${this.expr(n.callee.object)} for ${this.expr(n.arguments[0])}`;
    if (callTo(n, 'has') && isVisited(n.callee.object)) return `${this.expr(n.arguments[0])} is already marked in ${this.expr(n.callee.object)}`;
    if (n.type === 'LogicalExpression' && n.operator !== '??') {
      const child = p => p.type === 'LogicalExpression' && p.operator !== n.operator ? '(' + this.condition(p) + ')' : this.condition(p);
      return `${child(n.left)} ${n.operator === '&&' ? 'and' : 'or'} ${child(n.right)}`;
    }
    if (n.type === 'UnaryExpression' && n.operator === '!') {
      const test=n.argument;
      if (callTo(test, 'has') && isVisited(test.callee.object)) return `${this.expr(test.arguments[0])} has yet to be marked in ${this.expr(test.callee.object)}`;
      if (['CallExpression','OptionalCallExpression'].includes(test.type) && propName(test.callee) === 'has') return `${this.expr(test.callee.object)} does not contain ${this.expr(test.arguments[0])}`;
      if (propName(test.callee)==='isEmpty') return `${this.expr(test.callee.object)} is not empty`;
      if (test.type==='Identifier' && /^(?:node|root|head|curr|current|parent|leftNode|rightNode|firstNode|lastNode|slow|fast)$/.test(test.name)) return `${test.name} is missing`;
      if (propName(test) === 'next') return `${this.expr(test.object)} has no next node`;
      if (['left','right'].includes(propName(test)) && /^(?:root|node|head|current|curr|parent|leftChild|rightChild)$/.test(nameOf(test.object))) return `${this.expr(test.object)} has no ${propName(test)} child`;
      if (test.type === 'Identifier' && /^(?:is|has|can|should)[A-Z]/.test(test.name)) return `${this.expr(test)} is false`;
      if (test.type === 'MemberExpression' && test.computed && isVisited(test.object)) return `${this.expr(test.property)} is unmarked in ${this.expr(test.object)}`;
      if (propName(test)==='length' || propName(test)==='size') return `${this.expr(test.object)} is empty`;
      return `the test for ${this.expr(test)} fails`;
    }
    if (n.type === 'Identifier' && /^(?:root|head|node|list1|list2)$/.test(n.name)) return `${this.expr(n)} exists`;
    if (propName(n)==='length' || propName(n)==='size') return `${this.expr(n.object)} is not empty`;
    return this.expr(n);
  }
  binary(n) {
    const a = n.left, b = n.right, op = n.operator;
    if (oneStep(n, '+') && isSpan(a)) return `the number of positions from ${this.expr(a.right)} through ${this.expr(a.left)}, counting both ends`;
    if (isSpan(n)) return `the distance from ${this.expr(b)} to ${this.expr(a)}`;
    if (op === '%' && literal(b, 10) && /^(?:n|num|number|x)$/.test(nameOf(a))) return `the last decimal digit of ${this.expr(a)}, keeping its sign`;
    if (lastIndex(n)) return `the last index of ${this.expr(a.object)}`;
    if ((op === '>>' || op === '>>>') && literal(b, 1) && middlePair(a)) return `the lower middle position between ${this.expr(a.left)} and ${this.expr(a.right)}`;
    if ((isLength(a) || propName(a) === 'size') && literal(b, 0)) {
      if (['===','==','<='].includes(op)) return `${this.expr(a.object)} is empty`;
      if (['!==','!=','>'].includes(op)) return `${this.expr(a.object)} is not empty`;
    }
    if (['<', '<='].includes(op) && bounds(a, b)) return op === '<' ? `${this.expr(a)} is still before ${this.expr(b)}` : `${this.expr(a)} has not passed ${this.expr(b)}`;
    if ((op === '<' || op === '>') && numericDescription(b)) return `${this.expr(a)} is ${op === '<' ? 'less' : 'greater'} than ${numericDescription(b)}`;
    if (isBinary(n, '+') && isMath(b, 'floor')) {
      const half = b.arguments[0];
      if (isBinary(half, '/') && literal(half.right, 2) && isSpan(half.left) && sameRead(a, half.left.right)) {
        return `the lower middle position between ${this.expr(a)} and ${this.expr(half.left.left)}`;
      }
    }
    if (['===','==','!==','!='].includes(n.operator) && literal(n.right,0) && n.left.type === 'BinaryExpression' && n.left.operator === '%') {
      return `${this.expr(n.left.left)} ${n.operator.startsWith('!') ? 'is not' : 'is'} divisible by ${this.expr(n.left.right)}`;
    }
    const nested = p => ['BinaryExpression','LogicalExpression','ConditionalExpression'].includes(p.type) ? `(${this.expr(p)})` : this.expr(p);
    const l = nested(n.left), r = nested(n.right);
    if (n.left.type === 'CallExpression' || n.left.type === 'MemberExpression' && n.left.computed) {
      // Keep 'at index k' attached to the lookup, rather than suggesting that
      // the following arithmetic is also part of the index calculation.
      if (n.operator==='+') return `the sum of ${l} and ${r}`;
      if (n.operator==='-') return `the difference between ${l} and ${r}`;
      if (n.operator==='*') return `the product of ${l} and ${r}`;
    }
    if (n.operator === '%') return `the remainder of ${l} divided by ${r}`;
    const wording = comparisons[n.operator] || arithmetic[n.operator];
    if (!wording) unsupported(n);
    return `${l} ${wording} ${r}`;
  }
  expr(n) {
    if (!n) return '';
    switch(n.type) {
      case 'Identifier': return this.id(n);
      case 'ThisExpression': return 'this object';
      case 'Super': return 'the parent type';
      case 'NumericLiteral': case 'BigIntLiteral': case 'BooleanLiteral': return String(n.value);
      case 'NullLiteral': return 'nothing';
      case 'StringLiteral': return textValue(n.value);
      case 'TemplateLiteral': {
        const parts = n.quasis.flatMap((q,i) => [q.value.cooked ? textValue(q.value.cooked) : null, n.expressions[i] ? this.expr(n.expressions[i]) : null]).filter(Boolean);
        return parts.length ? `the text formed by joining ${series(parts)}` : 'an empty string';
      }
      case 'RegExpLiteral': {
        const names={'.':'any character except a line break','[a-zA-Z0-9]':'a letter or digit','\\s+':'one or more whitespace characters','^\\d+$':'a string containing only digits','^0+':'one or more leading zeros','^d+$':'a string containing only lowercase d characters','^[0-9a-fA-F]+$':'a string containing only hexadecimal digits'};
        return (n.flags.includes('g') ? 'every match for ' : 'the pattern for ') + (names[n.pattern] || textValue(n.pattern));
      }
      case 'MemberExpression': return this.member(n);
      case 'OptionalMemberExpression': return `${this.member(n)} when the object exists`;
      case 'SpreadElement': return `all entries of ${this.expr(n.argument)}`;
      case 'RestElement': return `the remaining arguments as ${this.expr(n.argument)}`;
      case 'AssignmentPattern': return `${this.expr(n.left)} defaulting to ${this.expr(n.right)}`;
      case 'ArrayPattern': return this.pattern(n);
      case 'ObjectPattern': return series(n.properties.map(p => this.expr(p)));
      case 'ArrayExpression': return n.elements.length ? `a list containing ${series(n.elements.map(p=>p ? this.expr(p) : 'an empty slot'))}` : 'an empty list';
      case 'ObjectProperty': return `${this.expr(n.key)} set to ${this.expr(n.value)}`;
      case 'ObjectExpression': return n.properties.length ? `a record with ${series(n.properties.map(p=>this.expr(p)))}` : 'an empty dictionary';
      case 'BinaryExpression': return this.binary(n);
      case 'LogicalExpression': {
        const a=this.expr(n.left), b=this.expr(n.right);
        if (isTest(n.left) && isTest(n.right) && n.operator !== '??') return this.condition(n);
        if (n.operator==='||' && (n.left.type==='CallExpression'&&propName(n.left.callee)==='get' || n.left.type==='MemberExpression') && literal(n.right,0)) return `${a} or zero if unset or empty`;
        if (n.operator==='??') return `${a} if present, otherwise ${b}`;
        if (n.operator==='||') return `${a} if its test succeeds, otherwise ${b}`;
        return `${a} if its test fails, otherwise ${b}`;
      }
      case 'UnaryExpression': {
        if(n.operator==='!') return this.condition(n);
        const value=this.expr(n.argument);
        if(n.operator==='-') return n.argument.type==='Identifier'&&n.argument.name==='Infinity'?'negative infinity':`negative ${n.argument.type==='BinaryExpression' ? '('+value+')' : value}`;
        const nouns={'+':'the numeric value of', '~':'the bitwise complement of', 'typeof':'the type of', 'delete':'the result of deleting', 'void':'no value after evaluating'};
        if (!nouns[n.operator]) unsupported(n);
        return `${nouns[n.operator]} ${value}`;
      }
      case 'UpdateExpression': {
        const v=this.expr(n.argument), verb=n.operator==='++'?'increase':'decrease';
        return `the value of ${v} ${n.prefix?'after':'before'} ${verb==='increase'?'increasing':'decreasing'} it by one`;
      }
      case 'ConditionalExpression': return `${this.expr(n.consequent)} if ${this.condition(n.test)}, otherwise ${this.expr(n.alternate)}`;
      case 'SequenceExpression': return `the last value after evaluating ${series(n.expressions.map(p=>this.expr(p)),'then')}`;
      case 'AssignmentExpression': return `the result of assigning ${this.expr(n.left)} the value ${n.operator==='=' ? this.expr(n.right) : this.binary({left:n.left,right:n.right,operator:n.operator.slice(0,-1)})}`;
      case 'ArrowFunctionExpression': case 'FunctionExpression': return this.rule(n);
      case 'NewExpression': return this.construct(n);
      case 'CallExpression': case 'OptionalCallExpression': return this.call(n);
      case 'AwaitExpression': return `the value obtained after waiting for ${this.expr(n.argument)}`;
      default: return unsupported(n);
    }
  }
  construct(n) {
    const name = this.expr(n.callee), args = n.arguments.map(p=>this.expr(p));
    if (name==='Array' || /^(?:Int|Uint|Float)\d+Array$/.test(name)) return args.length===1 ? (propName(n.arguments[0])==='length' ? `a ${name==='Array'?'list':name} with one entry per element of ${this.expr(n.arguments[0].object)}` : `a ${name==='Array'?'list':name} with ${args[0]} slots`) : args.length ? `a list containing ${series(args)}` : 'an empty list';
    if (name==='Set' || name==='Map') return args.length ? `a ${name==='Set'?'set':'dictionary'} initialized from ${args[0]}` : `an empty ${name==='Set'?'set':'dictionary'}`;
    return `a new ${name}${args.length ? ' using '+series(args) : ''}`;
  }
  call(n, asAction = false) {
    const c = n.callee;
    if (['MemberExpression','OptionalMemberExpression'].includes(c.type) && !c.computed) {
      return this.method(n, c, c.property.name, asAction) + (n.optional || c.optional ? ' when available' : '');
    }
    if (named(c,'Array')) return this.construct(n);
    const args=n.arguments.map(p=>this.expr(p)), [a,b]=args;
    if (named(c, 'dfs') && n.arguments.length >= 2) {
      const cell = gridPosition(n.arguments[0],n.arguments[1]);
      if (cell && /^(?:r|row)/.test((adjacentIndex(n.arguments[0])?.anchor || n.arguments[0]).name)) {
        return `the answer from exploring ${cell}${args.length > 2 ? ' with ' + series(args.slice(2)) : ''}`;
      }
    }
    if (named(c, 'dfs')) return `the answer from exploring ${series(args) || 'the starting state'}`;
    if (named(c, 'backtrack')) return `the result of exploring the choices starting with ${series(args) || 'the current choice'}`;
    if (named(c,'parseInt')) return `the integer read from ${a}${b?' in base '+b:''}`;
    if (named(c,'Number') || named(c,'BigInt') || named(c,'String') || named(c,'Boolean')) return `${a} converted to ${ {Number:'a number',BigInt:'an integer of arbitrary size',String:'text',Boolean:'a truth value'}[c.name]}`;
    return `the result of ${this.expr(c)}${args.length ? ' with ' + series(args) : ' with no arguments'}`;
  }
  eachEntry(source, fn, plural = false) {
    const [item,index,array] = fn.params;
    let entry = plural ? 'entries' : 'entry';
    if (item?.type === 'ArrayPattern') entry = `${plural ? 'groups' : 'group'} of ${this.expr(item)}`;
    else if (item && !named(item,'_') && !named(item,'entry') && !named(item,'entries')) entry += ' ' + this.expr(item);
    if (index) entry += ` at position ${this.expr(index)}`;
    return `${entry} in ${source}${array ? ' (called '+this.expr(array)+' inside this step)' : ''}`;
  }
  method(n, c, method, asAction) {
    const copy = method === 'sort' && cloneSource(c.object);
    const recv = this.expr(copy || c.object);
    if (method==='sort') {
      const f=n.arguments[0]; let order;
      if (!f) order='by text order';
      else if(isFunction(f)&&f.params.length===2&&f.body.type==='BinaryExpression'&&f.body.operator==='-'&&f.params.every(p=>p.type==='Identifier')) {
        const [a,b]=f.params;
        if(named(f.body.left,a.name)&&named(f.body.right,b.name)) order='from smallest to largest';
        if(named(f.body.left,b.name)&&named(f.body.right,a.name)) order='from largest to smallest';
        const l = f.body.left, r = f.body.right;
        if (l.computed && r.computed && sameRead(l.property, r.property) && l.property.type === 'NumericLiteral') {
          const position = l.property.value;
          const field = position === 0 ? 'first field' : position === 1 ? 'second field' : 'field at index ' + position;
          if (named(l.object, a.name) && named(r.object, b.name)) order = `from smallest to largest by each entry’s ${field}`;
          if (named(l.object, b.name) && named(r.object, a.name)) order = `from largest to smallest by each entry’s ${field}`;
        }
      }
      const ordering = order || 'using '+this.expr(f);
      if (copy) return `a copy of ${recv} sorted ${ordering}`;
      return asAction ? `sort ${recv} in place ${ordering}` : `${recv} sorted in place ${ordering}`;
    }
    if ((method==='map' || method==='filter' || method==='every') && isFunction(n.arguments[0]) && n.arguments[0].body.type !== 'BlockStatement') {
      const fn=n.arguments[0];
      const [item] = fn.params;
      const entries = this.eachEntry(recv,fn);
      if (method === 'map') {
        const value = fn.body;
        if (item?.type === 'Identifier' && callTo(value,'get') && sameRead(value.arguments[0],item) && !mentions(value.callee.object,item.name) && fn.params.length === 1) {
          if (named(value.callee.object,'rank') || named(value.callee.object,'ranks')) return `the rank of each value in ${recv}, looked up in the original order`;
          return `the values from ${this.expr(value.callee.object)} for the keys in ${recv}, in the same order`;
        }
        if (fn.params.length === 1 && value.type === 'MemberExpression' && !value.computed && sameRead(value.object,item)) {
          return `the ${words(value.property.name)} field from each entry of ${recv}, in order`;
        }
        if (!fn.params.length || (fn.params.length === 1 && named(item,'_') && !mentions(value,'_'))) {
          return `a list with ${this.expr(value)} for each entry of ${recv}`;
        }
        return `a list built in order: for each ${entries}, include ${this.expr(value)}`;
      }
      if (method === 'filter') return `the entries kept in order by selecting each ${entries} for which ${this.condition(fn.body)}`;
      return `the test succeeds for every ${entries}: ${this.condition(fn.body)}`;
    }
    const args = n.arguments.map(p=>this.expr(p)), [a,b,d]=args;
    if (recv==='Math') {
      const operand = n.arguments[0];
      if (['floor', 'ceil'].includes(method) && isBinary(operand, '/') && literal(operand.right, 2) && middlePair(operand.left)) {
        return `the ${method === 'floor' ? 'lower' : 'upper'} middle position between ${this.expr(operand.left.left)} and ${this.expr(operand.left.right)}`;
      }
      if (method === 'trunc' && isBinary(operand, '/') && literal(operand.right, 10)) return `${this.expr(operand.left)} with its last decimal digit removed`;
      const math={ floor:`${a} rounded down`,ceil:`${a} rounded up`,trunc:`${a} rounded toward zero`,sqrt:`the square root of ${a}`, abs:`the absolute value of ${a}`,log2:`the base-two logarithm of ${a}`,random:'a random number from zero up to but excluding one', max:`the ${args.length===2?'greater':'maximum'} of ${series(args)}`,min:`the ${args.length===2?'smaller':'minimum'} of ${series(args)}` };
      if (math[method]) return math[method];
    }
    if (method === 'reduce' && literal(n.arguments[1], 0) && isFunction(n.arguments[0])) {
      const f = n.arguments[0];
      if (f.params.length === 2 && isBinary(f.body, '+') && sameRead(f.params[0], f.body.left) && sameRead(f.params[1], f.body.right) && /^(?:sum|total)$/.test(nameOf(f.params[0]))) return `the total of all entries in ${recv}, starting at zero`;
    }
    if (recv==='String'&&method==='fromCharCode') return `the character represented by code ${a}`;
    if (recv==='Object' && method==='create') return `a dictionary with ${a} as its prototype`;
    if (recv==='Array'&&method==='from') return `a list built from ${a}${b?' using '+b:''}`;
    if (recv==='Number'&&method==='isInteger') return `${a} is an integer`;
    if (recv==='JSON'&&method==='stringify') return `the JSON text representing ${a}`;
    if (recv==='Date'&&method==='now') return 'the current time in milliseconds';
    if (recv==='console'&&method==='log') return `print ${series(args)}`;
    if (recv==='Object'&&['keys','values','entries'].includes(method)) return `the ${method==='entries'?'key and value pairs':method} of ${a}`;
    const object = recv;
    const [key, value] = n.arguments;
    if (asAction && method === 'set' && oneStep(value, '+')) {
      const previous = value.left;
      const get = previous.type === 'LogicalExpression' && ['||','??'].includes(previous.operator) && literal(previous.right, 0) ? previous.left : null;
      if (callTo(get, 'get') && sameRead(c.object, get.callee.object) && sameRead(key, get.arguments[0])) return `count one more occurrence of ${a} in ${object}, starting at zero for a new key`;
    }
    if (isMemo(c.object)) {
      if (method === 'set' && asAction) return `save ${b} in ${object} as the answer for ${a}`;
      if (method === 'get') return `the saved answer in ${object} for ${a}`;
    }
    if (isVisited(c.object) && asAction && method === 'add') return `mark ${a} as ${nameOf(c.object)}`;
    if (isVisited(c.object) && asAction && method === 'delete') return `remove the ${nameOf(c.object)} mark from ${a}`;
    if (asAction && method === 'push' && isStack(c.object)) return `put ${series(args)} on top of ${object}`;
    if (asAction && method === 'push' && isQueue(c.object)) return `add ${series(args)} at the back of ${object} to process later`;
    if (method === 'pop' && isStack(c.object)) return `the next item taken off the top of ${object}`;
    if (method === 'shift' && isQueue(c.object)) return `the next item taken from the front of ${object}`;
    if (method === 'push' && asAction && /^(?:ans|answers?|output|results?|res)$/.test(nameOf(c.object))) return `include ${series(args)} in ${object}`;
    if (method === 'push' && asAction && /^(?:path|currentPath)$/.test(nameOf(c.object))) return `extend ${object} with ${series(args)}`;
    switch(method) {
      case 'fill': {
        const range=`${b?' starting at '+b:''}${d?' up to but excluding '+d:''}`;
        return asAction ? `fill ${object} with ${a}${range}` : `${object} filled with ${a}${range}`;
      }
      case 'has': case 'includes': return `${object} contains ${a}${b?' starting at '+b:''}`;
      case 'get': return `the value stored under ${a} in ${object}`;
      case 'set': return asAction ? `store ${b} under ${a} in ${object}` : `${object} after storing ${b} under ${a}`;
      case 'add': return asAction ? `add ${a} to ${object}` : `${object} after adding ${a}`;
      case 'delete': return `remove ${a} from ${object}`;
      case 'push': return asAction ? `append ${series(args)} to ${object}` : `the new length of ${object} after appending ${series(args)}`;
      case 'unshift': return `insert ${series(args)} at the front of ${object}`;
      case 'pop': return `the item removed from the end of ${object}`;
      case 'shift': return `the item removed from the front of ${object}`;
      case 'enqueue': return `enqueue ${series(args)} in ${object}`;
      case 'dequeue': return `the first item removed from ${object}`;
      case 'front': return `the first item in ${object}`;
      case 'isEmpty': return `${object} is empty`;
      case 'size': return `the size of ${object}`;
      case 'values': case 'keys': case 'entries': return `the ${method==='entries'?'key and value pairs':method} of ${object}`;
      case 'reverse': return asAction ? `reverse ${object} in place` : `${object} reversed in place`;
      case 'slice': return args.length ? `the portion of ${object} from ${a}${b?' up to but excluding '+b:' through the end'}` : `a copy of ${object}`;
      case 'substring': return `the substring of ${object} between ${a} and ${b || 'the end'} excluding the larger index`;
      case 'splice': return `the items removed from ${object}, starting at ${a}${b?', removing '+b+' entries':', through the end'}${d?' and inserting '+series(args.slice(2)):''}`;
      case 'join': return `${object} joined ${a==='an empty string'?'without a separator':'with '+(a||'commas')+' between entries'}`;
      case 'split': return a==='an empty string'?`the characters of ${object}`:`${object} split at ${a || 'no separator'}${b?', keeping at most '+b+' parts':''}`;
      case 'repeat': return `${object} repeated ${a} times`;
      case 'charCodeAt': return `the character code at index ${a} in ${object}`;
      case 'indexOf': return `the first index of ${a} in ${object}${b?' starting at '+b:''}, or negative one if absent`;
      case 'map': return `a list built by applying ${a} to each entry of ${object}`;
      case 'filter': return `the entries of ${object} that pass ${a}`;
      case 'reduce': return `the result of combining entries of ${object} using ${a}${b?', starting with '+b:', starting with its first entry'}`;
      case 'forEach': return `apply ${a} to each entry of ${object}`;
      case 'every': return `every entry of ${object} passes ${a}`;
      case 'findIndex': return `the index of the first entry of ${object} that passes ${a}, or negative one if none does`;
      case 'toLowerCase': case 'toUpperCase': return `${object} converted to ${method==='toLowerCase'?'lowercase':'uppercase'}`;
      case 'trim': return `${object} with leading and trailing whitespace removed`;
      case 'replace': return `${object} with ${a} replaced by ${b}`;
      case 'startsWith': return `${object} starts with ${a}`;
      case 'localeCompare': return `the alphabetical comparison of ${object} with ${a}`;
      case 'padEnd': return `${object} padded on the right to length ${a}${b?' using '+b:''}`;
      case 'flat': return `${object} flattened by ${a||'one'} level${a?'s':''}`;
      case 'concat': return `${object} followed by ${series(args)}`;
      case 'test': return `${a} matches ${object}`;
      default: return `the result of ${words(method)} on ${object}${args.length?' with '+series(args):''}`;
    }
  }
  assign(left, right, op, depth) {
    if (isFunction(right) && op === '=') {
      this.fn(right, this.expr(left), depth);
      return;
    }
    if (op==='=' && left.type==='ArrayPattern') {
      const loc=left.elements.map(v=>v ? this.expr(v) : null);
      const vals=right.type==='ArrayExpression' ? right.elements.map(p=>this.expr(p)) : [];
      if (vals.length===2 && loc[0]===vals[1] && loc[1]===vals[0]) this.line(depth,`Swap ${loc[0]} and ${loc[1]}`);
      else if (vals.length && vals.length===loc.length) this.line(depth,'Assign simultaneously: '+loc.map((v,i)=>v&&`${v} receives ${vals[i]}`).filter(Boolean).join(', '));
      else if (loc.length===1) this.line(depth,`Set ${loc[0]} to the first entry of ${this.expr(right)}`);
      else this.line(depth,`Unpack ${this.expr(right)} into ${this.pattern(left)}, in order`);
      return;
    }
    const target=this.expr(left);
    if (op === '=' && left.type === 'Identifier' && callTo(right,'sort') && cloneSource(right.callee.object)) {
      return this.line(depth, `Keep ${this.expr(right)} as ${target}`);
    }
    const rightName = nameOf(right);
    const name = nameOf(left);
    if (op === '=' && right.type === 'UnaryExpression' && right.operator === '!' && sameRead(left, right.argument)) return this.line(depth, `Switch ${target} to its opposite truth value`);
    if (op === '=' && named(left, 'dp') && callTo(right, 'fill') && right.arguments.length === 1) {
      const array = right.callee.object;
      if (['NewExpression','CallExpression'].includes(array.type) && named(array.callee,'Array') && oneStep(array.arguments[0], '+')) {
        return this.line(depth, `Create a table of answers for states zero through ${this.expr(array.arguments[0].left)} and start each at ${this.expr(right.arguments[0])}`);
      }
    }
    if (op === '=' && name === 'digit' && isBinary(right, '%') && literal(right.right,10)) return this.line(depth, `Read the last decimal digit of ${this.expr(right.left)}, keeping its sign, into digit`);
    if (op === '=' && isMath(right,'trunc')) {
      const divided = right.arguments[0];
      if (isBinary(divided, '/') && literal(divided.right,10) && sameRead(left, divided.left)) return this.line(depth, `Drop the last decimal digit of ${target}`);
    }
    if (op === '=' && isBinary(right, '+') && isBinary(right.left, '*') && literal(right.left.right, 10) && sameRead(left, right.left.left) && named(right.right,'digit')) return this.line(depth, `Shift the digits of ${target} one decimal place left and add digit in the ones place`);
    if (op === '=' && name === 'skip' && named(right.callee, 'dfs')) return this.line(depth, `Evaluate the skip choice by exploring ${series(right.arguments.map(arg => this.expr(arg)))} and save it as skip`);
    if (op === '=' && right.type === 'NewExpression' && !right.arguments.length && ['Set','Map'].includes(nameOf(right.callee))) {
      const use = collectionPurpose(left);
      if (use) return this.line(depth, `Start ${target} empty to track ${use}`);
    }
    if (op === '=' && right.type === 'ArrayExpression' && !right.elements.length) {
      if (isStack(left)) return this.line(depth, `Start with no entries on ${target}`);
      if (isQueue(left)) return this.line(depth, `Start ${target} with no entries waiting to be processed`);
      if (/^(?:ans|answers?|results?|res|output)$/.test(name)) return this.line(depth, `Start ${target} with no collected answers`);
    }
    if (op === '=' && left.type === 'Identifier' && propName(right) === 'next' && sameRead(left, right.object)) return this.line(depth, `Advance ${target} to the next node`);
    if (op === '=' && propName(left) === 'next') return this.line(depth, `Link ${this.expr(left.object)} to ${this.expr(right)} as its successor`);
    if (op === '=' && left.type === 'Identifier' && isPointer(left)) {
      if (isMid(right)) return this.line(depth, `Keep the middle position as the new ${target} boundary`);
      if ((oneStep(right, '+') || oneStep(right, '-')) && isMid(right.left)) {
        const low = lowNames.has(name);
        if (low === (right.operator === '+')) return this.line(depth, `Continue searching strictly to the ${low ? 'right' : 'left'} of the middle position`);
      }
      if (literal(right, 0)) return this.line(depth, `Start ${target} at position zero`);
    }
    if (op === '=' && left.type === 'MemberExpression' && left.computed && oneStep(right, '+')) {
      const fallback = right.left;
      if (fallback.type === 'LogicalExpression' && ['||','??'].includes(fallback.operator) && literal(fallback.right,0) && sameRead(left, fallback.left)) {
        return this.line(depth, `Count one more occurrence of ${this.expr(left.property)} in ${this.expr(left.object)}, starting at zero for a new key`);
      }
    }
    if (op === '=' && left.type === 'MemberExpression' && left.computed && isMemo(left.object)) return this.line(depth, `Save ${this.expr(right)} as the answer for ${this.expr(left.property)} in ${this.expr(left.object)}`);
    if (op === '=' && (isMath(right, 'max') || isMath(right, 'min')) && right.arguments.length === 2) {
      const old = right.arguments.findIndex(candidate => sameRead(left, candidate));
      if (old !== -1) {
        const next = right.arguments[1 - old];
        const kind = isMath(right, 'max') ? 'larger' : 'smaller';
        if (oneStep(next, '+') && isSpan(next.left)) return this.line(depth, `Keep the ${kind} of ${target} and the length from ${this.expr(next.left.right)} through ${this.expr(next.left.left)}, including both ends`);
        if (left.computed && named(left.object,'dp') && isBinary(next, '+') && next.left.computed && sameRead(next.left.object, left.object)) {
          const remainder = next.left.property;
          if (isBinary(remainder, '-') && sameRead(remainder.left, left.property) && /^(?:w|weight|price|coin|cost)$/.test(nameOf(remainder.right))) {
            return this.line(depth, `For ${this.expr(left.property)}, keep the ${kind} of its saved answer and the alternative that spends ${this.expr(remainder.right)} and adds ${this.expr(next.right)} to the answer for the remaining amount`);
          }
        }
        return this.line(depth, `Update ${target} only if ${this.expr(next)} is ${kind}`);
      }
    }
    const description = numericDescription(left);
    if (op === '=' && description && (literal(right, 0) || named(right, 'Infinity') || (right.type === 'UnaryExpression' && right.operator === '-' && named(right.argument, 'Infinity')))) {
      return this.line(depth, `Start ${target} at ${this.expr(right)} to track ${description}`);
    }
    if (op === '=' && name === 'complement' && isBinary(right, '-') && named(right.left, 'target')) return this.line(depth,`Find the partner that would bring ${this.expr(right.right)} up to the target and call it ${target}`);
    if (op === '=' && name && name.toLowerCase().includes('window') && oneStep(right,'+') && isSpan(right.left)) return this.line(depth,`Count every position currently in the window, including both ends, for ${target}`);
    if (op === '=' && left.type === 'Identifier' && sameRead(left, right.left) && (oneStep(right,'+') || oneStep(right,'-'))) {
      return this.step(left, right.operator === '+', depth);
    }
    if (op === '=' && right.type === 'CallExpression' && ['pop','shift','dequeue'].includes(propName(right.callee))) {
      const container = right.callee.object;
      const position = propName(right.callee) === 'pop' ? (isStack(container) ? 'top' : 'end') : 'front';
      return this.line(depth, `Remove the next item from the ${position} of ${this.expr(container)} and call it ${target}`);
    }
    if (op === '=' && name && rightName && left.type === 'Identifier' && ['prev','previous'].includes(name)) return this.line(depth, `Remember ${this.expr(right)} as ${target} before moving on`);
    const value=this.expr(right);
    const actions={'=':`Set ${target} to ${isTest(right)&&right.type!=='BooleanLiteral'?'whether ':''}${value}`, '+=':`Add ${value} to ${target}`, '-=':`Subtract ${value} from ${target}`, '*=':`Multiply ${target} by ${value}`, '/=':`Divide ${target} by ${value}`};
    this.line(depth,actions[op] || `Set ${target} to ${this.binary({left,right,operator:op.slice(0,-1)})}`);
  }
  step(node, increasing, depth) {
    const target = this.expr(node);
    if (isPointer(node)) return this.line(depth, `Move ${target} one position ${increasing ? 'forward' : 'back'}`);
    if (node.type === 'MemberExpression' && node.computed && isCounts(node.object)) return this.line(depth, `${increasing ? 'Count one more' : 'Remove one counted'} occurrence of ${this.expr(node.property)} in ${this.expr(node.object)}`);
    return this.line(depth, `${increasing ? 'Increase' : 'Decrease'} ${target} by one`);
  }
  action(n, depth) {
    if(n.type==='AssignmentExpression') return this.assign(n.left,n.right,n.operator,depth);
    if(n.type==='UpdateExpression') return this.step(n.argument, n.operator==='++', depth);
    if(n.type==='UnaryExpression' && n.operator==='delete') return this.line(depth,`Delete ${this.expr(n.argument)}`);
    if (n.type === 'CallExpression' && n.callee.type === 'Identifier') {
      const args = n.arguments.map(a => this.expr(a));
      if (named(n.callee,'dfs') && n.arguments.length === 2) {
        const cell = gridPosition(n.arguments[0],n.arguments[1]);
        if (cell && /^(?:r|row)$/.test((adjacentIndex(n.arguments[0])?.anchor || n.arguments[0]).name)) return this.line(depth,`Explore ${cell}`);
      }
      if (named(n.callee,'dfs') || named(n.callee,'backtrack')) return this.line(depth,`Explore the choices from ${series(args) || 'the current state'}`);
      return this.line(depth,`Call ${this.expr(n.callee)}${args.length ? ' with ' + series(args) : ''}`);
    }
    if(n.type==='CallExpression' && !n.callee.computed && ['pop','shift','dequeue'].includes(propName(n.callee))) {
      const m=propName(n.callee);return this.line(depth, `Remove the ${m==='pop'?'last':'first'} item from ${this.expr(n.callee.object)}`);
    }
    if(n.type==='AwaitExpression') return this.line(depth,`Wait for ${this.expr(n.argument)}`);
    const text=['CallExpression','OptionalCallExpression'].includes(n.type) ? this.call(n,true) : this.expr(n);
    if(text.startsWith('the result of ')) this.line(depth,'Call '+text.slice(14));
    else this.line(depth,upper(text));
  }
  forLoop(n, depth) {
    const d=n.init?.type==='VariableDeclaration' && n.init.declarations.length===1 ? n.init.declarations[0] : null;
    const init=d?.init, id=d?.id?.name, test=n.test, u=n.update;
    const step = u?.type==='UpdateExpression'&&named(u.argument,id) ? (u.operator==='++' ? 1 : -1) : null;
    if(init&&step&&named(test?.left,id)&&((step===1&&['<','<='].includes(test.operator))||(step===-1&&['>','>='].includes(test.operator)))) {
      const to={'<':'up to but excluding','<=':'up through','>':'down to but excluding','>=':'down through'}[test.operator];
      if (literal(init,0) && step === 1 && test.operator === '<' && isLength(test.right)) {
        this.line(depth,`Scan ${this.expr(test.right.object)} from first to last, using ${this.expr(d.id)} as the index:`);
      } else if (lastIndex(init) && step === -1 && test.operator === '>=' && literal(test.right,0)) {
        this.line(depth,`Scan ${this.expr(init.left.object)} from last to first, using ${this.expr(d.id)} as the index:`);
      } else {
        this.line(depth,`For ${this.expr(d.id)} from ${this.expr(init)} ${to} ${this.expr(test.right)}:`);
      }
    } else {
      if(n.init) {if(n.init.type==='VariableDeclaration') this.stmt(n.init,depth); else this.action(n.init,depth);}
      // Keep a for-loop update in its header so a continue still performs it.
      let update='';
      if(u?.type==='UpdateExpression') update=`, ${u.operator==='++'?'increasing':'decreasing'} ${this.expr(u.argument)} by one after each pass`;
      else if(u?.type==='AssignmentExpression') {
        const val = u.operator==='='?this.expr(u.right):this.binary({left:u.left,right:u.right,operator:u.operator.slice(0,-1)});
        update=`, setting ${this.expr(u.left)} to ${val} after each pass`;
      } else if(u) update=`, evaluating ${this.expr(u)} after each pass`;
      this.line(depth,`${test?'While '+this.condition(test):'Repeat'}${update}:`);
    }
    this.body(n.body,depth+1);
  }
  branch(n, depth, label='If') {
    const block = n.consequent.type === 'BlockStatement' ? n.consequent.body : [n.consequent];
    const change = block.length === 1 && block[0].expression;
    const candidate = n.test.left, record = n.test.right;
    if (['<','>'].includes(n.test.operator) && change?.type === 'AssignmentExpression' && change.operator === '=' &&
        numericDescription(record) && sameRead(change.left, record) && sameRead(change.right, candidate)) {
      const window = /window(?:len|length|size)$/i.test(nameOf(candidate)) && /(?:len|length)$/i.test(nameOf(record));
      const noun = window ? 'this window' : this.expr(candidate);
      const comparison = window ? (n.test.operator === '>' ? 'longer' : 'shorter') : (n.test.operator === '>' ? 'greater' : 'less');
      this.line(depth, `${label} ${noun} is ${comparison} than ${window ? 'the best window found so far' : numericDescription(record)}:`);
      this.line(depth + 1, window ? 'Save its length as the new best' : `Remember ${noun} as the new ${this.expr(record)}`);
    } else {
      this.line(depth,`${label} ${this.condition(n.test)}:`);
      this.body(n.consequent,depth+1);
    }
    if(n.alternate?.type==='IfStatement') this.branch(n.alternate,depth,'Otherwise if');
    else if(n.alternate){this.line(depth,'Otherwise:');this.body(n.alternate,depth+1);}
  }
  stmt(n, depth) {
    switch(n.type) {
      case 'BlockStatement': return this.body(n,depth);
      case 'EmptyStatement': return;
      case 'FunctionDeclaration': return this.fn(n, this.expr(n.id),depth);
      case 'ClassDeclaration': {
        if (n.id.name === 'MinHeap') {
          const hash = createHash('sha256').update(this.source.slice(n.start,n.end)).digest('hex');
          if (heapClasses[hash]) {
            for (const line of heapClasses[hash].split('\n')) this.line(depth,line);
            return;
          }
        }
        this.line(depth,`CLASS ${n.id.name}${n.superClass?' extending '+this.expr(n.superClass):''}`);
        return this.statements(n.body.body, depth+1);
      }
      case 'ClassMethod': return this.fn(n,this.expr(n.key),depth);
      case 'VariableDeclaration':
        for(const d of n.declarations) { if(d.init) this.assign(d.id,d.init,'=',depth);else this.line(depth,`Reserve ${this.expr(d.id)} for a value`); }return;
      case 'ExpressionStatement': return this.action(n.expression,depth);
      case 'ReturnStatement': {
        const arg = n.argument;
        if (callTo(arg, 'get') && isMemo(arg.callee.object)) return this.line(depth, `Reuse ${this.expr(arg)}`);
        if (arg?.type === 'Identifier' && numericDescription(arg)) return this.line(depth, `Return ${numericDescription(arg)}`);
        if (arg?.type === 'MemberExpression' && arg.computed && named(arg.object, 'dp')) return this.line(depth, `Return the stored answer for ${this.expr(arg.property)} from dp`);
        this.line(depth,n.argument ? `Return ${isTest(n.argument) && n.argument.type !== 'BooleanLiteral' ? 'whether ' : ''}${this.expr(n.argument)}` : 'Return to the caller');return;
      }
      case 'IfStatement': return this.branch(n,depth);
      case 'WhileStatement': this.line(depth,`While ${this.condition(n.test)}:`);return this.body(n.body,depth+1);
      case 'DoWhileStatement': this.line(depth,'Repeat:');this.body(n.body,depth+1);return this.line(depth,`Continue repeating while ${this.condition(n.test)}`);
      case 'ForStatement': return this.forLoop(n,depth);
      case 'ForOfStatement': case 'ForInStatement': {
        const id=n.left.type==='VariableDeclaration'?n.left.declarations[0].id:n.left;
        this.line(depth,`For each ${n.type==='ForInStatement'?'key ':''}${this.expr(id)} in ${this.expr(n.right)}:`);
        return this.body(n.body,depth+1);
      }
      case 'BreakStatement': return this.line(depth,n.label?`Leave ${n.label.name}`:'Stop this loop');
      case 'ContinueStatement': return this.line(depth,n.label?`Move to the next pass of ${n.label.name}`:'Move to the next iteration');
      case 'ThrowStatement': return this.line(depth,`Raise ${this.expr(n.argument)}`);
      case 'TryStatement': this.line(depth,'Try:');this.body(n.block,depth+1);if(n.handler){this.line(depth,n.handler.param?`If an error occurs, name it ${this.expr(n.handler.param)}:`:'If an error occurs:');this.body(n.handler.body,depth+1);}if(n.finalizer){this.line(depth,'In all cases:');this.body(n.finalizer,depth+1);}return;
      default: return unsupported(n);
    }
  }
}

function translate(code) {
  const ast = parse(code,{sourceType:'unambiguous',allowReturnOutsideFunction:true});
  const writer = new Writer(code);
  writer.statements(ast.program.body,0);
  return writer.lines.join('\n');
}
module.exports = {translate};
