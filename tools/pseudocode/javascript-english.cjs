// Build-time only. Interpret the syntax tree so branches and nested functions
// remain attached to the statement that owns them. Unsupported syntax fails the build.
const { parse } = require('@babel/parser');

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

class Writer {
  constructor() { this.lines = []; this.rules = []; this.ruleCount = 0; }
  line(depth, text) {
    this.lines.push('    '.repeat(depth) + text);
    // Keep a callback's actual statements directly under the line that uses it.
    const rules = this.rules.splice(0);
    for (const {name, node} of rules) this.fn(node, name, depth + 1);
  }
  body(node, depth) { this.statements(node.type === 'BlockStatement' ? node.body : [node], depth); }
  statements(nodes, depth) {
    let prev;
    for (const n of nodes) {
      if (prev && n.loc.start.line > prev.loc.end.line + 1 && this.lines.at(-1)) this.lines.push('');
      this.stmt(n, depth);
      prev = n;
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
    return n.name;
  }
  member(n) {
    const prop = propName(n);
    if (!n.computed) {
      const obj = this.expr(n.object);
      if (prop === 'length') return `the length of ${obj}`;
      if (prop === 'size') return `the size of ${obj}`;
      if (prop === 'prototype') return `the ${obj} type`;
      if (n.object.type === 'ThisExpression') return `this object’s ${prop}`;
      return `${obj}’s ${n.property.name}`;
    }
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
    if (n.type === 'LogicalExpression' && n.operator !== '??') {
      const child = p => p.type === 'LogicalExpression' && p.operator !== n.operator ? '(' + this.condition(p) + ')' : this.condition(p);
      return `${child(n.left)} ${n.operator === '&&' ? 'and' : 'or'} ${child(n.right)}`;
    }
    if (n.type === 'UnaryExpression' && n.operator === '!') {
      const test=n.argument;
      if (['CallExpression','OptionalCallExpression'].includes(test.type) && propName(test.callee) === 'has') return `${this.expr(test.callee.object)} does not contain ${this.expr(test.arguments[0])}`;
      if (propName(test.callee)==='isEmpty') return `${this.expr(test.callee.object)} is not empty`;
      if (test.type==='Identifier' && /^(?:node|root|head|curr|current|parent|leftNode|rightNode|firstNode|lastNode|slow|fast)$/.test(test.name)) return `${test.name} is missing`;
      if (propName(test)==='length' || propName(test)==='size') return `${this.expr(test.object)} is empty`;
      return `the test for ${this.expr(test)} fails`;
    }
    if (propName(n)==='length' || propName(n)==='size') return `${this.expr(n.object)} is not empty`;
    return this.expr(n);
  }
  binary(n) {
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
    const op = comparisons[n.operator] || arithmetic[n.operator];
    if (!op) unsupported(n);
    return `${l} ${op} ${r}`;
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
        const value=this.expr(n.argument);
        if(n.operator==='-') return n.argument.type==='Identifier'&&n.argument.name==='Infinity'?'negative infinity':`negative ${n.argument.type==='BinaryExpression' ? '('+value+')' : value}`;
        if(n.operator==='!') return `the opposite truth value of ${value}`;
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
    if (named(c,'parseInt')) return `the integer read from ${a}${b?' in base '+b:''}`;
    if (named(c,'Number') || named(c,'BigInt') || named(c,'String') || named(c,'Boolean')) return `${a} converted to ${ {Number:'a number',BigInt:'an integer of arbitrary size',String:'text',Boolean:'a truth value'}[c.name]}`;
    return `the result of ${this.expr(c)}${args.length ? ' with ' + series(args) : ' with no arguments'}`;
  }
  method(n, c, method, asAction) {
    const recv=this.expr(c.object);
    if (method==='sort') {
      const f=n.arguments[0]; let order;
      if (!f) order='by text order';
      else if(isFunction(f)&&f.params.length===2&&f.body.type==='BinaryExpression'&&f.body.operator==='-'&&f.params.every(p=>p.type==='Identifier')) {
        const [a,b]=f.params;
        if(named(f.body.left,a.name)&&named(f.body.right,b.name)) order='from smallest to largest';
        if(named(f.body.left,b.name)&&named(f.body.right,a.name)) order='from largest to smallest';
      }
      const ordering = order || 'using '+this.expr(f);
      return asAction ? `sort ${recv} in place ${ordering}` : `${recv} sorted in place ${ordering}`;
    }
    if ((method==='map' || method==='filter' || method==='every') && isFunction(n.arguments[0]) && n.arguments[0].body.type !== 'BlockStatement') {
      const fn=n.arguments[0];
      const [item,index,array]=fn.params.map(p=>this.expr(p));
      const params = [item && item !== '_' && `item ${item}`, index && `index ${index}`, array && `list ${array}`].filter(Boolean);
      const taking = params.length ? ' using '+series(params) : '';
      if (method==='map') return `a list containing ${this.expr(fn.body)} for each entry of (${recv})${taking}`;
      if (method==='filter') return `each entry of (${recv}) for which ${this.condition(fn.body)}${taking}`;
      return `every entry of (${recv}) satisfies ${this.condition(fn.body)}${taking}`;
    }
    const args = n.arguments.map(p=>this.expr(p)), [a,b,d]=args;
    if (recv==='Math') {
      const math={ floor:`${a} rounded down`,ceil:`${a} rounded up`,trunc:`${a} rounded toward zero`,sqrt:`the square root of ${a}`, abs:`the absolute value of ${a}`,log2:`the base-two logarithm of ${a}`,random:'a random number from zero up to but excluding one', max:`the ${args.length===2?'greater':'maximum'} of ${series(args)}`,min:`the ${args.length===2?'smaller':'minimum'} of ${series(args)}` };
      if (math[method]) return math[method];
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
    const value=this.expr(right);
    if (op==='=' && right.type==='BinaryExpression' && named(left,right.left?.name) && literal(right.right,1) && ['+','-'].includes(right.operator)) {
      this.line(depth,`${right.operator==='+'?'Increase':'Decrease'} ${target} by one`); return;
    }
    const actions={'=':`Set ${target} to ${isTest(right)&&right.type!=='BooleanLiteral'?'whether ':''}${value}`, '+=':`Add ${value} to ${target}`, '-=':`Subtract ${value} from ${target}`, '*=':`Multiply ${target} by ${value}`, '/=':`Divide ${target} by ${value}`};
    this.line(depth,actions[op] || `Set ${target} to ${this.binary({left,right,operator:op.slice(0,-1)})}`);
  }
  action(n, depth) {
    if(n.type==='AssignmentExpression') return this.assign(n.left,n.right,n.operator,depth);
    if(n.type==='UpdateExpression') return this.line(depth,`${n.operator==='++'?'Increase':'Decrease'} ${this.expr(n.argument)} by one`);
    if(n.type==='UnaryExpression' && n.operator==='delete') return this.line(depth,`Delete ${this.expr(n.argument)}`);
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
      this.line(depth,`For ${id} from ${this.expr(init)} ${to} ${this.expr(test.right)}:`);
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
    this.line(depth,`${label} ${this.condition(n.test)}:`);
    this.body(n.consequent,depth+1);
    if(n.alternate?.type==='IfStatement') this.branch(n.alternate,depth,'Otherwise if');
    else if(n.alternate){this.line(depth,'Otherwise:');this.body(n.alternate,depth+1);}
  }
  stmt(n, depth) {
    switch(n.type) {
      case 'BlockStatement': return this.body(n,depth);
      case 'EmptyStatement': return;
      case 'FunctionDeclaration': return this.fn(n, n.id.name,depth);
      case 'ClassDeclaration': this.line(depth,`CLASS ${n.id.name}${n.superClass?' extending '+this.expr(n.superClass):''}`);return this.statements(n.body.body, depth+1);
      case 'ClassMethod': return this.fn(n,this.expr(n.key),depth);
      case 'VariableDeclaration':
        for(const d of n.declarations) { if(d.init) this.assign(d.id,d.init,'=',depth);else this.line(depth,`Reserve ${this.expr(d.id)} for a value`); }return;
      case 'ExpressionStatement': return this.action(n.expression,depth);
      case 'ReturnStatement':
        this.line(depth,n.argument ? `Return ${this.expr(n.argument)}` : 'Return to the caller');return;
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
  const writer = new Writer();
  writer.statements(ast.program.body,0);
  return writer.lines.join('\n');
}
module.exports = {translate};
