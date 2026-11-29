"""Render Python solutions as indented English, without executing the source.

Run with a JSON array of source strings on stdin. An unsupported construct fails
the build rather than quietly dropping a branch or displaying a generic step.
"""
import ast
import json
import re
import sys
import textwrap


def words(name):
    """Keep the identity of each variable while making multiword names readable."""
    if name == '_':
        return 'an unused value'
    # Keep one-letter indices, acronyms and numeric suffixes recognizable.
    phrase = re.sub(r'(?<=[a-z0-9])(?=[A-Z][a-z])', ' ', name.strip('_').replace('_', ' '))
    return ' '.join(word if word.isupper() else word.lower() for word in phrase.split())


def together(parts, conjunction='and'):
    parts = list(parts)
    if len(parts) < 3:
        return f' {conjunction} '.join(parts)
    return ', '.join(parts[:-1]) + f', {conjunction} ' + parts[-1]


def title(text):
    return text[:1].upper() + text[1:]


def is_name(node, name):
    return isinstance(node, ast.Name) and node.id == name


def is_int(node, value):
    return isinstance(node, ast.Constant) and type(node.value) is int and node.value == value


def grouped(node, text):
    return f'({text})' if isinstance(node, (ast.BinOp, ast.IfExp, ast.BoolOp)) else text


def dotted(node):
    if isinstance(node, ast.Name):
        return node.id
    if isinstance(node, ast.Attribute):
        base = dotted(node.value)
        if base:
            return f'{base}.{node.attr}'
    return ''


def same(left, right):
    # Loads and stores of the same table entry use different AST contexts.
    return ast.unparse(left) == ast.unparse(right)


def integer_offset(expr):
    """Identify a one-position step, including a constant written as negative."""
    if isinstance(expr, ast.BinOp) and is_int(expr.right, 1):
        if isinstance(expr.op, ast.Add):
            return expr.left, 1
        if isinstance(expr.op, ast.Sub):
            return expr.left, -1
    return None, 0


def midpoint(expr):
    """Return the actual two search bounds for either common midpoint formula."""
    if isinstance(expr, ast.BinOp) and isinstance(expr.op, ast.FloorDiv) and is_int(expr.right, 2):
        total = expr.left
        if isinstance(total, ast.BinOp) and isinstance(total.op, ast.Add):
            return dotted(total.left), dotted(total.right)
    if isinstance(expr, ast.BinOp) and isinstance(expr.op, ast.Add):
        half = expr.right
        if isinstance(half, ast.BinOp) and isinstance(half.op, ast.FloorDiv) and is_int(half.right, 2):
            diff = half.left
            if isinstance(diff, ast.BinOp) and isinstance(diff.op, ast.Sub) and same(diff.right, expr.left):
                return dotted(expr.left), dotted(diff.left)
    return None


BOUND_PAIRS = {('left', 'right'), ('l', 'r'), ('lo', 'hi'), ('low', 'high'), ('start', 'end')}
ADJACENCY_NAMES = {'graph', 'adj', 'adjacency', 'adj_list', 'adjacency_list', 'neighbors'}
GRID_NAMES = {'grid', 'matrix', 'board', 'mat', 'heights'}
SEQUENCES = {'list', 'str', 'tuple', 'deque'}
MEMO_NAMES = {'memo', 'cache', 'memoization'}
COUNT_NAMES = {'freq', 'freqs', 'count', 'counts', 'counter', 'frequency', 'frequencies'}


def count_table(name):
    return name.lower() in COUNT_NAMES or name.lower().endswith(('_count', '_counts', '_freq', '_freqs'))


def in_function(nodes):
    """Inspect one lexical scope without treating a helper's indices as the caller's."""
    for node in nodes:
        yield node
        if not isinstance(node, (ast.FunctionDef, ast.ClassDef, ast.Lambda)):
            yield from in_function(ast.iter_child_nodes(node))


BINARY = {
    ast.Add: 'plus', ast.Sub: 'minus', ast.Mult: 'times', ast.Div: 'divided by',
    ast.Mod: 'modulo', ast.Pow: 'raised to the power of',
    ast.BitAnd: 'bitwise AND', ast.BitOr: 'bitwise OR', ast.BitXor: 'bitwise XOR',
    ast.LShift: 'shifted left by', ast.RShift: 'shifted right by',
    ast.FloorDiv: 'floor-divided by', ast.MatMult: 'matrix-multiplied by',
}
COMPARISON = {
    ast.Eq: 'equals', ast.NotEq: 'differs from', ast.Lt: 'is less than',
    ast.LtE: 'is at most', ast.Gt: 'is greater than', ast.GtE: 'is at least',
    ast.In: 'is in', ast.NotIn: 'is missing from', ast.Is: 'is identical to',
    ast.IsNot: 'is distinct from',
}
OBJECTS = {'int': 'zero', 'str': 'empty text', 'list': 'an empty list',
           'set': 'an empty set', 'dict': 'an empty map', 'tuple': 'an empty tuple',
           'deque': 'an empty double-ended queue', 'SortedList': 'an empty sorted list',
           'SortedDict': 'an empty sorted map', 'Counter': 'an empty frequency map',
           'OrderedDict': 'an empty ordered map'}


class English:
    def __init__(self, tree):
        self.lines = []
        self.signatures = {}
        for node in ast.walk(tree):
            if isinstance(node, ast.FunctionDef):
                self.signatures[node.name] = [a.arg for a in node.args.posonlyargs + node.args.args if a.arg != 'self']
        self.bounds = {}
        self.indexed_by = {}
        self.grid_indices = set()
        self.written = set()
        self.function = ''
        self.attrs = {}
        self.window_edges = set()
        self.adjacencies = set()
        self.container_kinds = {}
        self.names = {}
        self.sale = 'maximumSaleItems' in self.signatures
        if self.sale:
            self.names.update(i='current item index', j='other item index', remaining='remaining budget',
                              purchase_count='previous purchase count', c='capacity')
        self.substring = 'lengthOfLongestSubstring' in self.signatures
        if self.substring:
            self.names.update(s='text', char_set='window characters', seen='counts', ch='character',
                              max_len='longest length', best='best length')

    def infer_roles(self, fn):
        self.function = fn.name
        nodes = list(in_function(fn.body))
        self.bounds = {}
        indexed = {}
        self.attrs = self.attrs.copy()
        self.window_edges = set()
        self.adjacencies = self.adjacencies.copy()
        for n in nodes:
            bucket = None
            if isinstance(n, (ast.For, ast.comprehension)) and isinstance(n.iter, ast.Subscript):
                bucket = n.iter
            elif isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute) and n.func.attr in {'add', 'append'}:
                bucket = n.func.value
            if isinstance(bucket, ast.Subscript) and dotted(bucket.value) in ADJACENCY_NAMES:
                self.adjacencies.add(dotted(bucket.value))
            if isinstance(n, ast.Attribute):
                key = dotted(n.value)
                self.attrs[key] = self.attrs.get(key, set()) | {n.attr}
            if isinstance(n, ast.For) and isinstance(n.iter, ast.Call) and is_name(n.iter.func, 'range'):
                self.window_edges.add(dotted(n.target))
        self.grid_indices = set()
        for n in nodes:
            if isinstance(n, ast.Assign) and len(n.targets) == 1 and isinstance(n.targets[0], ast.Name):
                pair = midpoint(n.value)
                if pair in BOUND_PAIRS and n.targets[0].id in {'m', 'mid', 'middle'}:
                    self.bounds[n.targets[0].id] = pair
            if isinstance(n, ast.Subscript) and isinstance(n.slice, ast.Name) and isinstance(n.value, ast.Name):
                indexed.setdefault(n.slice.id, set()).add(n.value.id)
            if isinstance(n, ast.Subscript) and isinstance(n.value, ast.Subscript):
                row, col = n.value.slice, n.slice
                if isinstance(row, ast.Name) and isinstance(col, ast.Name):
                    self.grid_indices.add((row.id, col.id))
        self.indexed_by = indexed
        if 'idx' in indexed:
            self.names['idx'] = 'index'
        if ('nr', 'nc') in self.grid_indices:
            self.names.update(nr='neighbor row', nc='neighbor column')
        if fn.name == 'maxProbability':
            self.names.update(prob='best probabilities', p='probability', neg_p='negated probability',
                              new_p='candidate probability', edge_p='edge probability', nei='neighbor',
                              succProb='edge probabilities', n='node count')
        if 'coinChange' in self.signatures or 'change' in self.signatures and 'coins' in self.signatures['change']:
            self.names.update(a='current amount', c='coin', dp='coin table')
        for middle, (low, high) in self.bounds.items():
            self.names.update({middle: 'midpoint', low: 'lower bound', high: 'upper bound'})
        for row, col in self.grid_indices:
            if (row, col) in {('r', 'c'), ('row', 'col')}:
                self.names.update({row: 'row', col: 'column'})
        for n in nodes:
            if isinstance(n, ast.For) and isinstance(n.target, ast.Name) and isinstance(n.iter, ast.Name):
                singular = {'coins': 'coin', 'words': 'word', 'prices': 'price', 'neighbors': 'neighbor',
                            'intervals': 'interval', 'edges': 'edge', 'children': 'child'}
                if n.iter.id in singular and len(n.target.id) == 1:
                    self.names[n.target.id] = singular[n.iter.id]

    def span(self, expr):
        if not isinstance(expr, ast.BinOp) or not isinstance(expr.op, ast.Add) or not is_int(expr.right, 1):
            return None
        diff = expr.left
        if not isinstance(diff, ast.BinOp) or not isinstance(diff.op, ast.Sub):
            return None
        left, right = dotted(diff.right), dotted(diff.left)
        if (left, right) in BOUND_PAIRS:
            if {left, right} & self.indexed_by.keys() or {left, right} & self.window_edges:
                return 'the number of positions in the window, including both ends'
            return f'the number of integers from {self.name(left)} through {self.name(right)}'
        if left and right and left in self.indexed_by and right in self.indexed_by:
            if self.indexed_by[left] & self.indexed_by[right]:
                return f'the number of positions from {self.name(left)} through {self.name(right)}'
        return None

    def step(self, target, direction):
        raw = dotted(target)
        if ('r', 'c') in self.grid_indices:
            if raw in {'c', 'r'}:
                way = ('right' if direction == 1 else 'left') if raw == 'c' else ('down' if direction == 1 else 'up')
                return f'Move one cell {way}'
        if raw in {'left', 'right', 'lo', 'hi', 'low', 'high'} or (raw in self.indexed_by and
                raw in {'i', 'j', 'k', 'l', 'r', 'idx', 'index', 'pos', 'position', 'start', 'end', 'front', 'back', 'ptr', 'read', 'write'}):
            return f'Move {self.value(target)} one position {"forward" if direction == 1 else "back"}'
        return None

    def state(self, key):
        if isinstance(key, (ast.Tuple, ast.List)):
            return 'the state with ' + self.sequence(key.elts)
        return f'the state for {self.value(key)}'

    def grid_cell(self, grid, row, col):
        position = (self.value(row), self.value(col))
        if position == ('row', 'column'):
            return f'the current cell in {grid}'
        if position == ('neighbor row', 'neighbor column'):
            return f'the neighboring cell in {grid}'
        r, dy = integer_offset(row)
        c, dx = integer_offset(col)
        coordinates = (dotted(r if dy else row), dotted(c if dx else col))
        if (dy or dx) and coordinates in self.grid_indices:
            vertical = {1: 'below', -1: 'above', 0: ''}[dy]
            horizontal = {1: 'to the right', -1: 'to the left', 0: ''}[dx]
            direction = ' and '.join(x for x in (vertical, horizontal) if x)
            anchor = 'the current cell' if coordinates in {('r', 'c'), ('row', 'col')} else f'({self.name(coordinates[0])}, {self.name(coordinates[1])})'
            return f'the cell {direction}{" of" if dx else ""} {anchor} in {grid}'
        return f'the cell in {grid} at ({position[0]}, {position[1]})'

    def table_entry(self, key):
        index = self.value(key)
        if self.function == 'coinChange':
            return f'the fewest coins needed for {index}'
        if self.function == 'change' and 'coins' in self.signatures['change']:
            return f'the number of combinations for {index}'
        if self.function == 'numDecodings':
            return f'the number of ways to decode the suffix starting at {index}'
        if self.function == 'wordBreak':
            return f'whether the first {index} characters can be split into words'
        return f'the table result for {index}'

    def improved(self, target, expr):
        """Only collapse a best-so-far update when the old value is an actual argument."""
        if any(isinstance(n, (ast.Call, ast.NamedExpr, ast.Yield, ast.YieldFrom)) for n in ast.walk(target)):
            return None
        if not isinstance(expr, ast.Call) or dotted(expr.func) not in ('max', 'min') or expr.keywords or len(expr.args) < 2:
            return None
        candidates = [a for a in expr.args if not same(target, a)]
        if len(candidates) != len(expr.args) - 1:
            return None
        larger = dotted(expr.func) == 'max'
        comparison = 'larger' if larger else 'smaller'
        candidate = self.value(candidates[0]) if len(candidates) == 1 else f'the {"largest" if larger else "smallest"} of ' + self.sequence(candidates)
        if len(candidates) == 1 and 'window' in (self.span(candidates[0]) or ''):
            return f'Update {self.target(target)} if this window is {"longer" if larger else "shorter"}'
        if isinstance(target, ast.Subscript) and is_name(target.value, 'dp') and len(candidates) == 1:
            choice = candidates[0]
            if isinstance(choice, ast.BinOp) and isinstance(choice.op, ast.Add):
                for prev, gain in [(choice.left, choice.right), (choice.right, choice.left)]:
                    if not isinstance(prev, ast.Subscript) or not is_name(prev.value, 'dp'):
                        continue
                    cost = prev.slice
                    if isinstance(cost, ast.BinOp) and isinstance(cost.op, ast.Sub) and same(cost.left, target.slice):
                        if self.function == 'coinChange' and not larger and is_int(gain, 1):
                            return ('Try taking one coin and making the rest of the amount with as few coins as possible. '
                                    'Keep this choice if it uses fewer coins')
                        return (f'Update the result for {self.value(target.slice)} if using {self.value(cost.right)} '
                                f'and adding {self.value(gain)} to the result for the remaining amount gives a {comparison} total')
        return f'Keep {candidate} as {self.target(target)} if it is {comparison} than the current value'

    def assignment(self, target, expr):
        v = self.value
        name = dotted(target)
        old, delta = integer_offset(expr)
        if name in self.bounds and midpoint(expr) == self.bounds[name]:
            return 'Choose the middle of the remaining range, rounding toward the lower bound'
        for middle, (low, high) in self.bounds.items():
            if name in (low, high) and (is_name(expr, middle) or is_name(old, middle)):
                if name == low and delta in (0, 1):
                    return 'Keep the upper part of the range, ' + ('starting just after the midpoint' if delta else 'including the midpoint')
                if name == high and delta in (0, -1):
                    return 'Keep the lower part of the range, ' + ('ending just before the midpoint' if delta else 'with the midpoint as the new upper bound')
        updated = self.improved(target, expr)
        if updated:
            return updated
        if old is not None and same(old, target):
            movement = self.step(target, delta)
            if movement:
                return movement
        if isinstance(expr, ast.List) and len(expr.elts) == 4:
            directions = {'(1, 0)': 'down', '(-1, 0)': 'up', '(0, 1)': 'right', '(0, -1)': 'left'}
            steps = [directions.get(ast.unparse(e)) for e in expr.elts]
            if all(steps) and len(set(steps)) == 4 and name in {'directions', 'dirs'}:
                return f'Use the four neighboring cells in this order: {together(steps)}'
        if isinstance(target, ast.Subscript):
            if isinstance(target.slice, ast.Slice):
                return None
            table, key = dotted(target.value), v(target.slice)
            if table == 'rank':
                return f'Record {v(expr)} as the rank of {key}'
            if table == 'prob' and self.function == 'maxProbability':
                return f'Record {v(expr)} as the best probability of reaching {key}'
            if table in MEMO_NAMES:
                return f'Save {v(expr)} as the answer for {self.state(target.slice)}'
            if isinstance(old, ast.Call) and isinstance(old.func, ast.Attribute) and old.func.attr == 'get' and same(old.func.value, target.value):
                if len(old.args) == 2 and same(old.args[0], target.slice) and is_int(old.args[1], 0) and not old.keywords:
                    return f'{"Add one to" if delta == 1 else "Subtract one from"} the count for {key} in {v(target.value)}, starting missing counts at zero'
            if table == 'parent' and isinstance(expr, ast.Subscript) and same(target, expr.slice) and same(target.value, expr.value):
                return f'Point {key} directly to its grandparent to shorten the path to its group representative'
            if table in ('seen', 'indices', 'positions', 'index_map') and isinstance(expr, ast.Name):
                return f'Record {v(expr)} for {key} in {v(target.value)} so it can be looked up later'
            if table == 'dp':
                if self.function == 'wordBreak' and isinstance(expr, ast.Constant) and expr.value is True:
                    return f'Mark the prefix of length {key} as splittable into words'
                if self.function == 'coinChange' and is_int(target.slice, 0) and is_int(expr, 0):
                    return 'Use zero coins to make an amount of zero'
                if self.function == 'change' and 'coins' in self.signatures['change'] and is_int(target.slice, 0) and is_int(expr, 1):
                    return 'Count one way to make zero by choosing no coins'
                return f'Record {v(expr)} for table entry {key}'
            if table == 'parent' and isinstance(expr, ast.Name):
                return f'Link {key} to {v(expr)} as its new parent'
            if self.function == 'dfs' and 'numIslands' in self.signatures and isinstance(target.value, ast.Subscript) and is_name(target.value.value, 'grid') and isinstance(expr, ast.Constant) and expr.value == '0':
                return f'Mark {self.grid_cell("grid", target.value.slice, target.slice)} as water so a later search skips this land'
        if (name and isinstance(expr, ast.Subscript) and is_name(expr.value, 'parent') and same(expr.slice, target)):
            return f'Follow the parent link from {v(target)} toward its group representative'

        if isinstance(expr, ast.Attribute) and name:
            head = expr
            hops = 0
            while isinstance(head, ast.Attribute) and head.attr == 'next':
                hops += 1
                head = head.value
            if hops and same(target, head):
                return f'Advance {v(target)} by ' + ('one node' if hops == 1 else f'{hops} nodes')
        if name and isinstance(expr, ast.Call):
            method = dotted(expr.func)
            if method == 'float' and len(expr.args) == 1:
                bound = v(expr)
                if ((bound == 'positive infinity' and name.startswith(('min_', 'shortest'))) or
                        (bound == 'negative infinity' and name.startswith(('max_', 'longest')))):
                    return f'Start {v(target)} at {bound} so the first finite candidate can improve it'
            if method == 'len' and len(expr.args) == 1:
                return f'Use {v(target)} for the number of entries in {v(expr.args[0])}'
            if method in ('Counter', 'collections.Counter') and len(expr.args) == 1:
                return f'Count each distinct value in {v(expr.args[0])} and keep its frequency in {v(target)}'
            if isinstance(expr.func, ast.Attribute) and not expr.args and not expr.keywords:
                obj = v(expr.func.value)
                if expr.func.attr == 'popleft':
                    return f'Take the next item from the front of {obj} as {v(target)}'
                if expr.func.attr == 'pop' and (dotted(expr.func.value) == 'stack' or self.container_kinds.get(dotted(expr.func.value)) == 'list'):
                    return f'Remove the last item from {obj} and use it as {v(target)}'
            if method in ('set', 'dict', 'list', 'deque', 'collections.deque') and not expr.args and not expr.keywords:
                return f'Start {v(target)} as {v(expr)}'
        if name and isinstance(expr, (ast.Set, ast.Dict, ast.List)) and not (expr.keys if isinstance(expr, ast.Dict) else expr.elts):
            if name in ('result', 'output', 'res', 'ans', 'answer') and isinstance(expr, ast.List):
                return f'Collect the answers in an initially empty list called {v(target)}'
            return f'Start {v(target)} as {v(expr)}'
        if name and self.span(expr):
            return f'Measure the current window from end to end and save its length as {v(target)}' if 'window' in self.span(expr) else None
        if isinstance(target, (ast.Tuple, ast.List)) and len(target.elts) == 2 and isinstance(expr, (ast.Tuple, ast.List)) and len(expr.elts) == 2:
            rows, cols = expr.elts
            if (isinstance(rows, ast.Call) and is_name(rows.func, 'len') and len(rows.args) == 1 and
                    isinstance(cols, ast.Call) and is_name(cols.func, 'len') and len(cols.args) == 1 and
                    isinstance(cols.args[0], ast.Subscript) and is_int(cols.args[0].slice, 0) and
                    same(cols.args[0].value, rows.args[0])):
                return f'Read the number of rows in {v(rows.args[0])} as {v(target.elts[0])} and the width of the first row as {v(target.elts[1])}'
            first, second = expr.elts
            if (tuple(dotted(t) for t in target.elts) == ('nr', 'nc') and
                    all(isinstance(n, ast.BinOp) and isinstance(n.op, ast.Add) for n in (first, second)) and
                    (dotted(first.left), dotted(second.left)) in self.grid_indices):
                return f'Find the neighboring row and column by moving from ({v(first.left)}, {v(second.left)}) by the offsets ({v(first.right)}, {v(second.right)})'
        if name and isinstance(expr, ast.Subscript) and isinstance(expr.slice, ast.Slice):
            return f'Take {v(expr)} as {v(target)}'
        if name and isinstance(expr, ast.Call) and dotted(expr.func) in ('set', 'sorted', 'list', 'sum') and len(expr.args) == 1 and not expr.keywords:
            return f'Use {v(expr)} as {v(target)}'
        if name and isinstance(expr, ast.BinOp) and isinstance(expr.op, ast.Mod) and same(expr.left, target):
            return f'Reduce {v(target)} modulo {v(expr.right)}'
        if name and (name in ('complement', 'need', 'needed') and isinstance(expr, ast.BinOp)
                     and isinstance(expr.op, ast.Sub) and is_name(expr.left, 'target')):
            return f'Find the missing partner that would sum with {v(expr.right)} to the target and call it {v(target)}'
        if isinstance(expr, ast.BinOp) and isinstance(expr.op, ast.Mult) and isinstance(expr.left, ast.List) and len(expr.left.elts) == 1:
            initial = expr.left.elts[0]
            if isinstance(initial, (ast.List, ast.Set, ast.Dict)):
                return f'Prepare {v(target)} with {v(expr.right)} slots referring to the same initial value, {v(initial)}'
            if isinstance(expr.right, ast.BinOp) and isinstance(expr.right.op, ast.Add) and is_int(expr.right.right, 1):
                return f'Prepare {v(target)} for every index from zero through {v(expr.right.left)}, with {v(initial)} as the initial value'
            return f'Prepare {v(target)} with {v(expr.right)} slots, each initially holding {v(initial)}'
        if isinstance(target, ast.Name) and isinstance(expr, ast.Name):
            if name.startswith(('prev_', 'old_')):
                return f'Remember {v(expr)} as {v(target)} before the next update'
        if name and isinstance(expr, ast.Constant):
            return f'Start {v(target)} at {v(expr)}' if name not in self.written else f'Change {v(target)} to {v(expr)}'
        if name and isinstance(expr, ast.Subscript) and isinstance(expr.slice, ast.Name) and expr.slice.id in self.bounds:
            return f'Read {v(target)} from the midpoint of {v(expr.value)}'
        return None

    def name(self, raw):
        return self.names.get(raw, words(raw))

    def sequence(self, items):
        return together(self.value(x) for x in items)

    @staticmethod
    def annotation_kind(annotation):
        while isinstance(annotation, ast.Subscript) and dotted(annotation.value).split('.')[-1] in ('Optional', 'Annotated'):
            annotation = annotation.slice
        base = annotation.value if isinstance(annotation, ast.Subscript) else annotation
        if isinstance(base, ast.Constant) and isinstance(base.value, str):
            return base.value
        return dotted(base).split('.')[-1]

    def condition(self, expr, negative=False):
        val = self.value(expr)
        if isinstance(expr, ast.BoolOp) and not negative:
            joiner = ' and ' if isinstance(expr.op, ast.And) else ' or '
            return joiner.join(grouped(x, self.condition(x)) for x in expr.values)
        if isinstance(expr, ast.Call) and is_name(expr.func, 'len') and len(expr.args) == 1:
            return f'{self.value(expr.args[0])} is {"empty" if negative else "not empty"}'
        if isinstance(expr, ast.Name):
            kind = self.container_kinds.get(expr.id) or ''
            if self.attrs.get(expr.id, set()) & {'left', 'right', 'next', 'children'} and expr.id.lower() in {'p', 'q', 'node', 'root', 'head', 'current', 'root1', 'root2', 't1', 't2', 'tree'}:
                return f'{val} is missing' if negative else f'{val} exists'
            if kind.lower() in ('deque', 'list', 'tuple', 'set', 'dict', 'defaultdict', 'str', 'counter'):
                return f'{val} is empty' if negative else f'{val} is not empty'
            if kind.endswith('Node'):
                return f'{val} is missing' if negative else f'{val} exists'
            if kind in ('int', 'float'):
                return f'{val} is zero' if negative else f'{val} is nonzero'
            if kind == 'bool':
                return f'{val} is false' if negative else f'{val} is true'
        if isinstance(expr, ast.Attribute) and expr.attr in {'left', 'right', 'next'}:
            owner = dotted(expr.value)
            if {'left', 'right'} <= self.attrs.get(owner, set()) or self.container_kinds.get(owner, '').endswith('Node'):
                return f'{val} is missing' if negative else f'{val} exists'
        return f'not ({val})' if negative else val

    def range_description(self, node):
        args = node.args
        start, stop = ('0', self.value(args[0])) if len(args) == 1 else (self.value(args[0]), self.value(args[1]))
        if len(args) == 1 and isinstance(args[0], ast.Call) and is_name(args[0].func, 'len'):
            return f'each index of {self.value(args[0].args[0])}, from first to last'
        if len(args) < 3 or is_int(args[2], 1):
            end = args[-1] if len(args) == 1 else args[1]
            if isinstance(end, ast.BinOp) and isinstance(end.op, ast.Add) and is_int(end.right, 1):
                return f'{start} through {self.value(end.left)}'
            return f'{start} up to but excluding {stop}'
        step = args[2]
        if isinstance(step, ast.UnaryOp) and isinstance(step.op, ast.USub):
            suffix = '' if is_int(step.operand, 1) else f' in steps of {self.value(step.operand)}'
            end = args[1]
            if isinstance(end, ast.BinOp) and isinstance(end.op, ast.Sub) and is_int(end.right, 1):
                return f'{start} down through {self.value(end.left)}{suffix}'
            if isinstance(end, ast.UnaryOp) and isinstance(end.op, ast.USub) and is_int(end.operand, 1):
                return f'{start} down through 0{suffix}'
            return f'{start} down to but excluding {stop}{suffix}'
        return f'{start} toward {stop} (exclusive), stepping by {self.value(step)}'

    def target(self, node):
        if isinstance(node, (ast.List, ast.Tuple)):
            return self.sequence(node.elts)
        return self.value(node)

    def for_header(self, target, iterable):
        if (isinstance(iterable, ast.Call) and is_name(iterable.func, 'zip') and not iterable.keywords
                and isinstance(target, (ast.List, ast.Tuple)) and len(target.elts) == len(iterable.args) == 2
                and is_name(iterable.args[0], 'edges') and isinstance(target.elts[0], (ast.Tuple, ast.List))
                and len(target.elts[0].elts) == 2):
            ends = self.target(target.elts[0])
            return f'For each edge with endpoints {ends}, paired with {self.target(target.elts[1])} from {self.value(iterable.args[1])}'
        var = self.target(target)
        if isinstance(iterable, ast.Call):
            if is_name(iterable.func, 'range'):
                span = self.range_description(iterable)
                if is_name(target, '_'):
                    if len(iterable.args) == 1:
                        return f'Repeat {self.value(iterable.args[0])} times'
                    return f'Repeat once for each index from {span}'
                if span.startswith('each index'):
                    return f'For {var} at {span}'
                return f'For {var} from {span}'
            if is_name(iterable.func, 'enumerate') and isinstance(target, (ast.Tuple, ast.List)) and len(target.elts) == 2:
                index, item = (self.target(x) for x in target.elts)
                start = self.value(iterable.args[1]) if len(iterable.args) > 1 else '0'
                if iterable.keywords:
                    start = self.value(iterable.keywords[0].value)
                return f'For each {item} in {self.value(iterable.args[0])}, counting {index} from {start}'
        return f'For each {var} in {self.value(iterable)}'

    def value(self, node):
        v = self.value
        if isinstance(node, ast.Name):
            return self.name(node.id)
        if isinstance(node, ast.Constant):
            val = node.value
            if val is None:
                return 'no value'
            if isinstance(val, bool):
                return str(val).lower()
            if isinstance(val, str):
                return json.dumps(val, ensure_ascii=False) if val else 'empty text'
            if val is Ellipsis:
                return 'the ellipsis marker'
            return str(val)
        if isinstance(node, ast.Attribute):
            field = self.name(node.attr)
            owner = dotted(node.value)
            if node.attr in {'left', 'right', 'val'} and (self.container_kinds.get(owner, '').endswith('TreeNode') or {'left', 'right'} <= self.attrs.get(owner, set())):
                base = v(node.value)
                if node.attr == 'val':
                    return f'the value at {base}'
                return f'the {node.attr} child of {base}'
            if is_name(node.value, 'self'):
                return f'this object’s {field}'
            return f'{v(node.value)}’s {field}'
        if isinstance(node, ast.Subscript):
            base, pos = v(node.value), node.slice
            if isinstance(pos, ast.Slice):
                if pos.lower is pos.upper is pos.step is None:
                    return f'a copy of {base}'
                if (pos.lower is pos.upper is None and isinstance(pos.step, ast.UnaryOp)
                        and isinstance(pos.step.op, ast.USub) and is_int(pos.step.operand, 1)):
                    return f'{base} in reverse order'
                span = f' starting at {v(pos.lower)}' if pos.lower else ''
                if pos.upper:
                    span += f' stopping before {v(pos.upper)}'
                if pos.step:
                    span += f' stepping by {v(pos.step)}'
                return f'the portion of {base}{span}'
            if self.sale and isinstance(node.value, ast.Subscript) and is_name(node.value.value, 'items'):
                if is_int(pos, 0) or is_int(pos, 1):
                    return f'the {"factor" if is_int(pos, 0) else "price"} of the item at {v(node.value.slice)}'
            if self.substring and is_name(node.value, 's'):
                return f'the character at {v(pos)}'
            if self.substring and is_name(node.value, 'seen'):
                return f'the count for {v(pos)}'
            if isinstance(pos, ast.UnaryOp) and isinstance(pos.op, ast.USub) and is_int(pos.operand, 1):
                if self.container_kinds.get(dotted(node.value)) in ('dict', 'defaultdict', 'Counter', 'SortedDict'):
                    return f'{base} at key negative one'
                return f'the last item in {base}'
            if dotted(node.value) in MEMO_NAMES:
                return f'the saved answer for {self.state(pos)}'
            owner = dotted(node.value)
            if owner in self.adjacencies:
                return f'the connections from {v(pos)} in {base}'
            if owner == 'rank':
                return f'the recorded rank of {v(pos)}'
            if owner in {'dist', 'distance', 'distances'}:
                return f'the recorded distance for {v(pos)}'
            if owner == 'prob' and self.function == 'maxProbability':
                return f'the best probability recorded for {v(pos)}'
            if is_name(node.value, 'dp'):
                return self.table_entry(pos)
            if isinstance(node.value, ast.Subscript) and dotted(node.value.value) in GRID_NAMES:
                return self.grid_cell(v(node.value.value), node.value.slice, pos)
            if self.container_kinds.get(dotted(node.value), '').lower() in SEQUENCES:
                origin, delta = integer_offset(pos)
                if delta and isinstance(origin, ast.Name):
                    return f'the entry {"after" if delta == 1 else "before"} position {v(origin)} in {base}'
            if is_int(pos, 0) and self.container_kinds.get(dotted(node.value), '').lower() in SEQUENCES:
                return f'the first entry in {base}'
            if isinstance(pos, ast.Name) and pos.id in {'right', 'left'} and dotted(node.value) in self.indexed_by.get(pos.id, ()):
                return f'the {"character" if self.container_kinds.get(dotted(node.value)) == "str" else "item"} at the {pos.id} boundary of {base}'
            if count_table(dotted(node.value)) and self.container_kinds.get(dotted(node.value)) in ('Counter', 'dict', 'defaultdict'):
                return f'the count of {v(pos)} in {base}'
            if isinstance(pos, ast.Tuple):
                key = f'the key ({self.sequence(pos.elts)})'
            else:
                key = f'({v(pos)})' if isinstance(pos, (ast.BinOp, ast.IfExp)) else v(pos)
            if isinstance(node.value, ast.Subscript):
                table = v(node.value.value)
                if dotted(node.value.value) in {'dist', 'distance', 'distances'}:
                    # dist may hold either all-pairs distances or a grid of distances.
                    position = (dotted(node.value.slice), dotted(pos))
                    if position in {('r', 'c'), ('nr', 'nc'), ('row', 'col')}:
                        return self.grid_cell('the distance table', node.value.slice, pos)
                return f'the entry for ({v(node.value.slice)}, {v(pos)}) in {table}'
            if self.container_kinds.get(owner, '').lower() in {'dict', 'defaultdict', 'ordereddict', 'sorteddict'}:
                return f'the value recorded for {key} in {base}'
            return f'{base} at {key}'
        if isinstance(node, ast.BinOp):
            # Give common indexing and bit operations their geometric or numeric meaning.
            a, b = v(node.left), v(node.right)
            if self.function == 'maxProfit' and isinstance(node.op, ast.Sub) and a == 'price' and b == 'min price':
                return 'the profit from selling at this price after buying at the lowest price seen'
            if isinstance(node.op, ast.BitAnd):
                if is_int(node.right, 1):
                    return f'the last binary digit of {a}'
                previous, offset = integer_offset(node.right)
                if offset == -1 and same(node.left, previous):
                    return f'{a} with its lowest set bit cleared'
            if isinstance(node.op, ast.BitOr) and self.container_kinds.get(dotted(node.left)) == self.container_kinds.get(dotted(node.right)) == 'set':
                return f'the union of {a} and {b}'
            if isinstance(node.op, ast.Sub) and is_int(node.right, 1) and isinstance(node.left, ast.Call) and is_name(node.left.func, 'len') and len(node.left.args) == 1:
                return f'the last index of {v(node.left.args[0])}'
            span = self.span(node)
            if span:
                return span
            if isinstance(node.op, ast.Mult) and isinstance(node.left, (ast.List, ast.Tuple)):
                return f'{a}, repeated {grouped(node.right, b)} times'
            if isinstance(node.op, ast.Mod):
                return f'the remainder when {grouped(node.left, a)} is divided by {grouped(node.right, b)}'
            if isinstance(node.op, ast.FloorDiv):
                return f'{grouped(node.left, a)} divided by {grouped(node.right, b)}, rounded down'
            a = grouped(node.left, a)
            b = grouped(node.right, b)
            return f'{a} {BINARY[type(node.op)]} {b}'
        if isinstance(node, ast.UnaryOp):
            arg = v(node.operand)
            if isinstance(node.op, ast.Not):
                return self.condition(node.operand, negative=True)
            if isinstance(node.op, ast.USub):
                return f'negative {arg}' if not isinstance(node.operand, ast.BinOp) else f'the negative of ({arg})'
            if isinstance(node.op, ast.UAdd):
                return f'positive {arg}'
            if isinstance(node.op, ast.Invert):
                return f'{arg} with every bit flipped'
        if isinstance(node, ast.BoolOp):
            joiner = ' and ' if isinstance(node.op, ast.And) else ' or '
            return joiner.join(f'({v(x)})' if isinstance(x, ast.BoolOp) else v(x) for x in node.values)
        if isinstance(node, ast.Compare):
            left = node.left
            parts = []
            for op, right in zip(node.ops, node.comparators):
                a, b = v(left), v(right)
                if isinstance(op, (ast.Eq, ast.NotEq)) and isinstance(left, ast.BinOp) and isinstance(left.op, ast.Mod) and is_int(right, 0):
                    verb = 'is divisible by' if isinstance(op, ast.Eq) else 'is not divisible by'
                    parts.append(f'{v(left.left)} {verb} {v(left.right)}')
                elif isinstance(left, ast.Call) and is_name(left.func, 'len') and len(left.args) == 1 and is_int(right, 0) and isinstance(op, (ast.Eq, ast.NotEq, ast.Gt)):
                    parts.append(f'{v(left.args[0])} is {"empty" if isinstance(op, ast.Eq) else "not empty"}')
                elif (isinstance(right, ast.Call) and is_name(right.func, 'len') and isinstance(left, ast.Name)
                      and left.id in {'i', 'j', 'idx', 'index', 'pos', 'start', 'end'} and len(right.args) == 1 and isinstance(op, ast.Eq)):
                    parts.append(f'{a} reaches the position just past the end of {v(right.args[0])}')
                elif (dotted(left), dotted(right)) in self.bounds.values() and isinstance(op, (ast.Lt, ast.LtE)):
                    parts.append('the lower bound is below the upper bound' if isinstance(op, ast.Lt) else 'at least one candidate remains between the bounds')
                elif isinstance(op, (ast.In, ast.NotIn)) and dotted(right) in MEMO_NAMES:
                    parts.append(f'{self.state(left)} {"already has" if isinstance(op, ast.In) else "still needs"} a saved answer')
                elif isinstance(op, (ast.In, ast.NotIn)) and dotted(right) in ('visited', 'seen') and self.container_kinds.get(dotted(right)) == 'set':
                    parts.append(f'{a} {"has already" if isinstance(op, ast.In) else "has never"} been recorded in {b}')
                elif isinstance(op, ast.Lt) and is_int(right, 0):
                    parts.append(f'{a} is negative')
                elif self.sale and is_name(left, 'i') and isinstance(right, ast.Call) and is_name(right.func, 'len') and is_name(right.args[0], 'items') and isinstance(op, ast.Eq):
                    parts.append('there are no more items to consider')
                elif isinstance(right, ast.Constant) and right.value is None and isinstance(op, (ast.Is, ast.IsNot)):
                    parts.append(f'{a} {"has no value" if isinstance(op, ast.Is) else "has a value"}')
                else:
                    parts.append(f'{a} {COMPARISON[type(op)]} {b}')
                left = right
            return ' and '.join(parts)
        if isinstance(node, ast.Call):
            return self.call(node)
        if isinstance(node, ast.IfExp):
            return f'{v(node.body)} if {v(node.test)}, otherwise {v(node.orelse)}'
        if isinstance(node, (ast.Tuple, ast.List, ast.Set)):
            kind = {ast.Tuple: 'tuple', ast.List: 'list', ast.Set: 'set'}[type(node)]
            return f'a {kind} containing {self.sequence(node.elts)}' if node.elts else f'an empty {kind}'
        if isinstance(node, ast.Dict):
            parts = [f'all entries from {v(val)}' if key is None else f'{v(key)} mapped to {v(val)}'
                     for key, val in zip(node.keys, node.values)]
            return 'a map with ' + together(parts) if parts else 'an empty map'
        if isinstance(node, (ast.ListComp, ast.GeneratorExp, ast.SetComp, ast.DictComp)):
            kind = {ast.ListComp:'list', ast.GeneratorExp:'sequence', ast.SetComp:'set', ast.DictComp:'map'}[type(node)]
            expression = f'{v(node.key)} mapped to {v(node.value)}' if isinstance(node, ast.DictComp) else v(node.elt)
            qualifiers = []
            for comp in node.generators:
                header = self.for_header(comp.target, comp.iter)
                qualifiers.append(header[:1].lower() + header[1:])
                qualifiers.extend('where ' + v(check) for check in comp.ifs)
            return f'a {kind} of {expression}, ' + ', '.join(qualifiers)
        if isinstance(node, ast.Lambda):
            return f'a function taking {self.parameters(node.args)} and returning {v(node.body)}'
        if isinstance(node, ast.Starred):
            return 'each value from ' + v(node.value)
        if isinstance(node, ast.JoinedStr):
            return 'text formed by joining ' + together(v(x) for x in node.values)
        if isinstance(node, ast.FormattedValue):
            result = 'the text of ' + v(node.value)
            if node.format_spec:
                result += ' using format ' + v(node.format_spec)
            return result
        if isinstance(node, ast.NamedExpr):
            return f'the value {v(node.value)}, also saved as {self.target(node.target)}'
        if isinstance(node, ast.Yield):
            return 'yield ' + (v(node.value) if node.value else 'no value')
        if isinstance(node, ast.YieldFrom):
            return 'yield each result from ' + v(node.value)
        raise ValueError(f'Unhandled Python expression {type(node).__name__} on line {getattr(node, "lineno", "?")}')

    def call(self, node):
        name = dotted(node.func)
        short = node.func.attr if isinstance(node.func, ast.Attribute) else name
        values = [self.value(arg) for arg in node.args]
        options = [f'{words(k.arg)} set to {self.value(k.value)}' if k.arg else f'options from {self.value(k.value)}' for k in node.keywords]
        n = len(values)
        a, b, c = (values + [''] * 3)[:3]
        args = together(values)
        if name == 'range':
            span = self.range_description(node)
            return span if span.startswith('each index') else f'the integers from {span}'
        if name == 'enumerate' and 1 <= n <= 2 and not options:
            return f'the indices and values in {a}, counting from {b or "0"}'
        if name == 'zip' and not options:
            return f'the corresponding entries of {args} in parallel'
        if short in ('sorted', 'sort') and (name == 'sorted' or isinstance(node.func, ast.Attribute)):
            container = a if name == 'sorted' else self.value(node.func.value)
            by, reverse = '', False
            for key in node.keywords:
                if key.arg == 'key':
                    if isinstance(key.value, ast.Lambda):
                        by = f', ordering each {self.parameters(key.value.args)} by {self.value(key.value.body)}'
                    else:
                        by = f', ordered by {self.value(key.value)}'
                elif key.arg == 'reverse' and isinstance(key.value, ast.Constant):
                    reverse = key.value.value
                else:
                    break
            else:
                direction = 'descending' if reverse else 'ascending'
                if name == 'sorted':
                    return f'a sorted copy of {container} in {direction} order{by}'
                return f'sort {container} in place in {direction} order{by}'
        if not options:
            if name == 'float' and n == 1 and isinstance(node.args[0], ast.Constant):
                if str(node.args[0].value).lower() in ['inf', 'infinity', '+inf']:
                    return 'positive infinity'
                if str(node.args[0].value).lower() in ['-inf', '-infinity']:
                    return 'negative infinity'
            if n == 1 and name == 'len' and isinstance(node.args[0], ast.Call) and is_name(node.args[0].func, 'set') and len(node.args[0].args) == 1:
                return f'the number of distinct values in {self.value(node.args[0].args[0])}'
            if name in ('max', 'min') and n:
                adjective = 'largest' if name == 'max' else 'smallest'
                if n == 2:
                    pair = together(grouped(x, text) for x, text in zip(node.args, values))
                    return f'the {"greater" if name == "max" else "lesser"} of {pair}'
                return f'the {adjective} value {"in" if n == 1 else "among"} {args}'
            if short == 'defaultdict' and n == 1:
                default = OBJECTS.get(dotted(node.args[0]), f'the result of calling {a}')
                return f'a map that initializes each missing key to {default}'
            if short in OBJECTS and not n and (short == name or name.startswith('collections.')):
                return OBJECTS[short]
            single = {
                'len': 'the length of {}', 'abs': 'the absolute value of {}', 'sum': 'the sum of {}',
                'ord': 'the character code of {}', 'chr': 'the character with code {}',
                'str': '{} as text', 'int': '{} converted to an integer', 'float': '{} converted to a decimal number',
                'list': 'a list of the values in {}', 'set': 'a set of the distinct values in {}',
                'dict': 'a map built from {}', 'tuple': 'a tuple of the values in {}',
                'deque': 'a double-ended queue containing the values in {}',
                'Counter': 'the frequency of each value in {}', 'reversed': '{} in reverse order',
                'all': 'whether every value in {} is true', 'any': 'whether any value in {} is true',
                'next': 'the next value from {}', 'iter': 'an iterator over {}',
                'bin': 'the binary representation of {} including its prefix', 'type': 'the type of {}',
                'print': 'print {}', 'math.isqrt': 'the integer square root of {}',
                'math.ceil': '{} rounded up', 'math.factorial': 'the factorial of {}',
                'random.choice': 'a random choice from {}', 'heapq.heappop': 'the entry with the smallest key removed from {}',
                'heapq.heapify': 'rearrange {} into a min-heap', 'sys.setrecursionlimit': 'set the recursion limit to {}',
            }
            library = {'collections.Counter': 'Counter', 'collections.deque': 'deque'}
            if n == 1 and library.get(name, name) in single:
                return single[library.get(name, name)].format(a)
            if name == 'sys.getrecursionlimit' and not n:
                return 'the current recursion limit'
            double = {
                'isinstance': f'whether {a} has type {b}',
                'divmod': f'the quotient rounded down and the remainder when dividing {a} by {b}',
                'map': f'the results of applying {a} to each value in {b}',
                'math.gcd': f'the greatest common divisor of {a} and {b}',
                'random.randint': f'a random integer from {a} through {b}',
                'heapq.heappush': f'push {b} into {a}',
                'heapq.heapreplace': f'the smallest item removed from {a}, replacing it with {b}',
                'bisect.bisect_left': f'the insertion index for {b} before equal entries in sorted {a}',
                'bisect.bisect_right': f'the insertion index for {b} after equal entries in sorted {a}',
                'bisect.insort': f'insert {b} in sorted order into {a}',
                'int': f'{a} interpreted as a base-{b} integer',
            }
            if name in ('bisect_left', 'bisect_right') and n == 2:
                return f'the first insertion position in sorted {a} {"before" if name.endswith("left") else "after"} equal entries for {b}'
            if n == 2 and name in double:
                return double[name]
            if isinstance(node.func, ast.Attribute):
                obj = self.value(node.func.value)
                raw = dotted(node.func.value)
                owner = node.func.value
                if short == 'append' and n == 1 and isinstance(owner, ast.Subscript) and dotted(owner.value) in self.adjacencies:
                    entry = node.args[0]
                    source = self.value(owner.slice)
                    if isinstance(entry, ast.Tuple) and len(entry.elts) == 2:
                        destination, weight = (self.value(item) for item in entry.elts)
                        return f'record a connection from {source} to {destination} carrying {weight}'
                    if isinstance(entry, ast.Name):
                        return f'record {a} as a neighbor of {source}'
                if raw.startswith('self.sem_') or raw in {'self.limit', 'self.barrier', 'self.done1', 'self.done2'}:
                    if short == 'acquire' and n == 0:
                        return f'wait until a permit from {obj} is available, then take it'
                    if short == 'release' and n == 0:
                        return f'return a permit to {obj} so a waiting operation can proceed'
                    if short == 'wait' and n == 0:
                        return f'wait for the rest of the group at {obj}' if raw == 'self.barrier' else f'wait for the signal from {obj}'
                    if short == 'set' and n == 0:
                        return f'signal {obj} so waiting operations can proceed'
                if short == 'add' and n == 1 and raw in ('seen', 'visited'):
                    return f'record {a} in {obj} so it can be recognized on a later visit'
                if short == 'append' and n == 1 and raw in ('q', 'queue'):
                    return f'queue {a} at the back of {obj}'
                if short == 'append' and n == 1 and raw == 'stack':
                    return f'push {a} onto the stack'
                if short == 'pop' and n == 0 and raw in ('path', 'current') and self.function in ('dfs', 'backtrack'):
                    return f'the last choice removed from {obj}'
                if short == 'append' and n == 1 and raw in ('path', 'current') and self.function in ('dfs', 'backtrack'):
                    return f'extend {obj} with the choice {a}'
                simple = {
                    (0, 'popleft'): f'the first item removed from {obj}',
                    (0, 'reverse'): f'reverse {obj} in place',
                    (0, 'clear'): f'clear all entries from {obj}',
                    (0, 'items'): f'the key and value pairs in {obj}',
                    (0, 'keys'): f'the keys in {obj}', (0, 'values'): f'the values in {obj}',
                    (0, 'lower'): f'{obj} in lowercase', (0, 'upper'): f'{obj} in uppercase',
                    (0, 'isdigit'): f'whether {obj} consists entirely of digits',
                    (0, 'isalnum'): f'whether {obj} consists entirely of letters or digits',
                    (0, 'split'): f'{obj} split into words at whitespace',
                    (0, 'strip'): f'{obj} with surrounding whitespace removed',
                    (0, 'bit_length'): f'the number of bits in the magnitude of {obj}',
                    (1, 'join'): f'{a} joined into text using {obj} as the separator',
                    (1, 'append'): f'append {a} to {obj}', (1, 'appendleft'): f'add {a} to the front of {obj}',
                    (1, 'add'): f'add {a} to {obj}', (1, 'remove'): f'remove {a} from {obj}',
                    (1, 'discard'): f'remove {a} from {obj} if present',
                    (1, 'extend'): f'append every value from {a} to {obj}',
                    (1, 'count'): f'the number of occurrences of {a} in {obj}',
                    (1, 'index'): f'the first index of {a} in {obj}',
                    (1, 'split'): f'{obj} split at each occurrence of {a}',
                    (1, 'get'): f'the value for {a} in {obj}, or no value if missing',
                    (2, 'get'): f'the value for {a} in {obj} (use {b} if missing)',
                    (2, 'setdefault'): f'the value for {a} in {obj} (insert {b} if missing)',
                    (2, 'insert'): f'insert {b} at index {a} in {obj}',
                    (2, 'replace'): f'{obj} with every {a} replaced by {b}',
                }
                if (n, short) in simple:
                    return simple[n, short]
                if short == 'pop':
                    owner = dotted(node.func.value)
                    kind = self.container_kinds.get(owner)
                    if not n:
                        return f'an item removed from {obj}' if kind == 'set' else f'the last item removed from {obj}'
                    if n == 1:
                        return f'the item removed from {obj} at {a}'
                    if n == 2:
                        return f'the entry removed from {obj} for key {a} (use {b} if missing)'
        if short in self.signatures and (name == short or isinstance(node.func, ast.Attribute) and is_name(node.func.value, 'self')):
            params = self.signatures[short]
            if short in ('dfs', 'backtrack') and len(node.args) == len(params) and not options:
                if len(params) == 2 and tuple(params) in self.grid_indices:
                    for i, (arg, param) in enumerate(zip(node.args, params)):
                        base, step = integer_offset(arg)
                        if step and is_name(base, param) and is_name(node.args[1-i], params[1-i]):
                            direction = ('below' if step == 1 else 'above') if i == 0 else ('to the right' if step == 1 else 'to the left')
                            return f'the result of exploring the adjacent cell {direction} with {short}'
                choices = []
                for parameter, arg, rendered in zip(params, node.args, values):
                    base, step = integer_offset(arg)
                    if step and is_name(base, parameter) and parameter in {'i', 'j', 'idx', 'index', 'start', 'pos'}:
                        choices.append(f'the {"next" if step == 1 else "previous"} position for {self.name(parameter)}')
                    else:
                        choices.append(rendered if is_name(arg, parameter) else f'{self.name(parameter)} set to {rendered}')
                return f'the result of exploring with {short} using {together(choices)}' if choices else f'the result of {short} with no arguments'
            details = [f'{self.name(params[i])} set to {val}' if i < len(params) and self.name(params[i]) != val else val for i, val in enumerate(values)] + options
            return f'the result of {short}' + (f' with {together(details)}' if details else ' with no arguments')
        if isinstance(node.func, ast.Attribute):
            label = f'{short} on {self.value(node.func.value)}'
        else:
            label = node.func.id if isinstance(node.func, ast.Name) else self.value(node.func)
        arguments = together(values + options)
        if label and label[0].isupper() and '.' not in label and not isinstance(node.func, ast.Attribute):
            return f'a new {label}' + (f' with {arguments}' if arguments else '')
        return f'the result of calling {label}' + (f' with {arguments}' if arguments else ' with no arguments')

    def parameters(self, args):
        regular = args.posonlyargs + args.args
        defaults = [None] * (len(regular) - len(args.defaults)) + args.defaults
        parts = []
        for arg, default in zip(regular, defaults):
            if arg.arg != 'self':
                parts.append(self.name(arg.arg) + (f' (default {self.value(default)})' if default else ''))
        if args.vararg:
            parts.append(f'remaining arguments as {self.name(args.vararg.arg)}')
        for arg, default in zip(args.kwonlyargs, args.kw_defaults):
            parts.append(self.name(arg.arg) + (f' (default {self.value(default)})' if default else ''))
        if args.kwarg:
            parts.append(f'additional named arguments as {self.name(args.kwarg.arg)}')
        return ', '.join(parts)

    def block(self, body, depth):
        for index, node in enumerate(body):
            if isinstance(node, (ast.Import, ast.ImportFrom)):
                continue
            if isinstance(node, ast.Expr) and isinstance(node.value, ast.Constant) and isinstance(node.value.value, str):
                continue  # Docstrings do not perform an algorithm step.
            # Use a single blank line at major branches and function boundaries.
            if index and isinstance(node, (ast.For, ast.While, ast.ClassDef, ast.FunctionDef)):
                self.blank()
            self.statement(node, depth)

    def collection(self, expr, depth, target=None):
        """Explain eager comprehensions in iteration order; generators must stay lazy."""
        containers = {ast.ListComp: 'list', ast.SetComp: 'set', ast.DictComp: 'map'}
        kind = containers.get(type(expr))
        if not kind:
            return False

        def emit(at, line):
            self.lines.append('    ' * at + line)

        v = self.value
        loops = expr.generators
        if isinstance(expr, ast.ListComp) and len(loops) == 1 and not loops[0].ifs:
            loop, entry = loops[0], expr.elt
            if isinstance(entry, ast.Subscript) and is_name(entry.value, 'rank') and same(entry.slice, loop.target):
                action = f'the saved ranks for each value in {v(loop.iter)}, in iteration order'
                emit(depth, f'Store {action} in {target}' if target else f'Return {action}')
                return True
        if target and isinstance(expr, ast.ListComp) and len(loops) == 1:
            loop = loops[0]
            value = expr.elt
            if (not loop.ifs and is_name(loop.target, '_') and isinstance(loop.iter, ast.Call)
                    and is_name(loop.iter.func, 'range') and len(loop.iter.args) == 1
                    and isinstance(value, ast.BinOp) and isinstance(value.op, ast.Mult)
                    and isinstance(value.left, ast.List) and len(value.left.elts) == 1
                    and isinstance(value.left.elts[0], ast.Constant)):
                emit(depth, f'Prepare {target} with {v(loop.iter.args[0])} independent rows and {v(value.right)} columns, filling every entry with {v(value.left.elts[0])}')
                return True

        emit(depth, f'Build a new {kind}' + (f' for {target}:' if target else ' for the answer:'))
        nesting = depth + 1
        for loop in loops:
            emit(nesting, self.for_header(loop.target, loop.iter) + ':')
            nesting += 1
            for check in loop.ifs:
                emit(nesting, f'If {self.condition(check)}:')
                nesting += 1
        if kind == 'map':
            emit(nesting, f'Use {v(expr.key)} as the key and record {v(expr.value)} for it')
        elif kind == 'set':
            emit(nesting, f'Include {v(expr.elt)} once among the distinct results')
        else:
            emit(nesting, f'Append {v(expr.elt)} to the new list')
        if not target:
            emit(depth, f'Return the completed {kind}')
        return True

    def blank(self):
        if self.lines and self.lines[-1]:
            self.lines.append('')

    def statement(self, node, depth):
        def emit(line):
            self.lines.append('    ' * depth + line)
        def nested(nodes):
            self.block(nodes, depth + 1)
        v = self.value
        if isinstance(node, ast.FunctionDef):
            context = (self.names, self.bounds, self.indexed_by, self.grid_indices, self.written, self.function, self.attrs, self.window_edges, self.adjacencies)
            self.names = self.names.copy()
            self.written = set()
            self.infer_roles(node)
            for dec in node.decorator_list:
                if dotted(dec.func if isinstance(dec, ast.Call) else dec).split('.')[-1] in ('cache', 'lru_cache'):
                    if isinstance(dec, ast.Call) and (dec.args or dec.keywords):
                        limit = dec.args[0] if dec.args else next((k.value for k in dec.keywords if k.arg == 'maxsize'), None)
                        size = 'all' if isinstance(limit, ast.Constant) and limit.value is None else f'up to {v(limit)}' if limit else 'up to 128'
                    else:
                        size = 'all' if dotted(dec).endswith('cache') and not dotted(dec).endswith('lru_cache') else 'up to 128'
                    emit(f'Remember {size} previous results by their arguments and reuse them on a matching call')
                else:
                    emit('Apply the decorator ' + v(dec))
            label = 'Initialize the object' if node.name == '__init__' else node.name
            emit(f'FUNCTION {label}({self.parameters(node.args)})')
            outer = self.container_kinds
            self.container_kinds = outer.copy()
            for arg in node.args.posonlyargs + node.args.args + node.args.kwonlyargs:
                self.container_kinds[arg.arg] = self.annotation_kind(arg.annotation)
            nested(node.body)
            self.container_kinds = outer
            self.names, self.bounds, self.indexed_by, self.grid_indices, self.written, self.function, self.attrs, self.window_edges, self.adjacencies = context
            self.blank()
        elif isinstance(node, ast.ClassDef):
            if node.name == 'Solution' and not node.bases and not node.decorator_list:
                self.block(node.body, depth)
                return
            emit(f'CLASS {node.name}' + (f' extending {self.sequence(node.bases)}' if node.bases else ''))
            nested(node.body)
            self.blank()
        elif isinstance(node, ast.If):
            branch = node
            header = 'If'
            while True:
                emit(f'{header} {self.condition(branch.test)}:')
                nested(branch.body)
                if len(branch.orelse) != 1 or not isinstance(branch.orelse[0], ast.If) or branch.col_offset != branch.orelse[0].col_offset:
                    break
                branch = branch.orelse[0]
                header = 'Otherwise, if'
            if branch.orelse:
                emit('Otherwise:')
                nested(branch.orelse)
        elif isinstance(node, (ast.For, ast.While)):
            emit((self.for_header(node.target, node.iter) if isinstance(node, ast.For) else f'While {self.condition(node.test)}') + ':')
            nested(node.body)
            if node.orelse:
                emit('If the loop finished without an early exit:')
                nested(node.orelse)
        elif isinstance(node, (ast.Assign, ast.AnnAssign)):
            targets = node.targets if isinstance(node, ast.Assign) else [node.target]
            if not node.value:
                emit(f'Declare {self.target(targets[0])}')
                return
            for t in targets:
                kind = self.container_kinds.get(dotted(node.value))
                if isinstance(node.value, ast.Call):
                    kind = dotted(node.value.func).split('.')[-1]
                elif isinstance(node.value, (ast.Set, ast.SetComp)):
                    kind = 'set'
                elif isinstance(node.value, (ast.Dict, ast.DictComp)):
                    kind = 'dict'
                elif isinstance(node.value, (ast.List, ast.ListComp)):
                    kind = 'list'
                if isinstance(t, ast.Name):
                    self.container_kinds[t.id] = kind or self.annotation_kind(node.annotation if isinstance(node, ast.AnnAssign) else None)
            if len(targets) == 1:
                if self.collection(node.value, depth, self.target(targets[0])):
                    return
                action = self.assignment(targets[0], node.value)
                self.written.add(dotted(targets[0]))
                if action:
                    emit(action)
                    return
            if len(targets) == 1 and isinstance(targets[0], (ast.Tuple, ast.List)):
                names = [self.target(x) for x in targets[0].elts]
                if isinstance(node.value, (ast.Tuple, ast.List)) and len(names) == len(node.value.elts):
                    values = [v(x) for x in node.value.elts]
                    if len(names) == 2 and names == values[::-1]:
                        emit(f'Swap {names[0]} and {names[1]}')
                    else:
                        dependent = any(isinstance(x, ast.Name) and self.name(x.id) in names for x in ast.walk(node.value))
                        suffix = ' together, using the old values' if dependent else ''
                        emit('Set ' + together(f'{name} to {val}' for name, val in zip(names, values)) + suffix)
                else:
                    emit(f'Unpack {v(node.value)} into {together(names)}, in order')
            else:
                emit(f'Set {together(self.target(t) for t in targets)} to {v(node.value)}')
        elif isinstance(node, ast.AugAssign):
            target, value = self.target(node.target), v(node.value)
            if isinstance(node.op, (ast.Add, ast.Sub)) and is_int(node.value, 1):
                if isinstance(node.target, ast.Subscript) and count_table(dotted(node.target.value)):
                    emit(f'{"Count one more" if isinstance(node.op, ast.Add) else "Remove one occurrence of"} {v(node.target.slice)} in {v(node.target.value)}')
                    return
                move = self.step(node.target, 1 if isinstance(node.op, ast.Add) else -1)
                if move:
                    emit(move)
                    return
            if isinstance(node.target, ast.Subscript) and is_name(node.target.value, 'dp') and isinstance(node.op, ast.Add):
                if self.function == 'change' and 'coins' in self.signatures['change'] and isinstance(node.value, ast.Subscript) and is_name(node.value.value, 'dp'):
                    rest = node.value.slice
                    if isinstance(rest, ast.BinOp) and isinstance(rest.op, ast.Sub) and same(rest.left, node.target.slice):
                        emit(f'Count the combinations for {v(node.target.slice)} that use {v(rest.right)} by adding the combinations for the remaining amount')
                        return
            if isinstance(node.op, ast.Add):
                emit(f'Add {value} to {target}')
            elif isinstance(node.op, ast.Mult):
                emit(f'Multiply {target} by {value}')
            elif isinstance(node.op, ast.Mod):
                emit(f'Reduce {target} modulo {value}')
            elif isinstance(node.op, ast.Sub):
                emit(f'Subtract {value} from {target}')
            else:
                emit(f'Set {target} to {v(ast.BinOp(node.target, node.op, node.value))}')
        elif isinstance(node, ast.Return):
            if self.collection(node.value, depth):
                return
            if isinstance(node.value, ast.IfExp):
                emit(f'If {self.condition(node.value.test)}:')
                self.lines.append('    ' * (depth + 1) + f'Return {v(node.value.body)}')
                emit(f'Otherwise, return {v(node.value.orelse)}')
                return
            emit(f'Return {v(node.value)}' if node.value else 'Return to the caller')
        elif isinstance(node, (ast.Break, ast.Continue, ast.Pass)):
            emit({ast.Break: 'Exit this loop', ast.Continue: 'Continue with the next iteration', ast.Pass: 'Do nothing'}[type(node)])
        elif isinstance(node, ast.Delete):
            emit('Delete ' + together(self.target(x) for x in node.targets))
        elif isinstance(node, ast.Expr):
            action = v(node.value)
            if isinstance(node.value, ast.Constant) and node.value.value is Ellipsis:
                emit('The template leaves this step to the implementation')
            elif action.startswith('the result of exploring the adjacent cell '):
                emit('Explore the adjacent cell ' + action.removeprefix('the result of exploring the adjacent cell '))
            elif action.startswith('the result of exploring with '):
                emit('Explore with ' + action.removeprefix('the result of exploring with '))
            elif action.startswith('the last choice removed from '):
                emit('Undo the last choice in ' + action.removeprefix('the last choice removed from ') + ' before trying another branch')
            elif action.startswith('the result of calling '):
                emit('Call ' + action[len('the result of calling '):])
            elif action.startswith('the result of '):
                emit('Call ' + action[len('the result of '):])
            elif action.startswith('the first item removed from '):
                emit('Remove the first item from ' + action[len('the first item removed from '):])
            elif action.startswith('the entry with the smallest key removed from '):
                emit('Discard the entry with the smallest key from ' + action.removeprefix('the entry with the smallest key removed from '))
            elif action.startswith('the last item removed from '):
                emit('Remove the last item from ' + action[len('the last item removed from '):])
            else:
                emit(title(action))
        elif isinstance(node, (ast.Import, ast.ImportFrom)):
            return  # Library setup does not change the algorithm's state.
        elif isinstance(node, (ast.Nonlocal, ast.Global)):
            scope = 'enclosing function' if isinstance(node, ast.Nonlocal) else 'global scope'
            emit(f'Use {together(self.name(x) for x in node.names)} from the {scope}')
        elif isinstance(node, ast.With):
            emit('While using ' + together(v(x.context_expr) + (' as ' + self.target(x.optional_vars) if x.optional_vars else '') for x in node.items) + ':')
            nested(node.body)
        elif isinstance(node, ast.Assert):
            emit('Require that ' + v(node.test) + (f' or report {v(node.msg)}' if node.msg else ''))
        elif isinstance(node, ast.Raise):
            emit('Raise ' + (v(node.exc) if node.exc else 'the same error again'))
        else:
            raise ValueError(f'Unhandled Python statement {type(node).__name__} on line {node.lineno}')


def translate(code):
    tree = ast.parse(textwrap.dedent(code).strip())
    renderer = English(tree)
    renderer.block(tree.body, 0)
    result = '\n'.join(renderer.lines).strip()
    if not result:
        raise ValueError('The source contains no executable statements')
    return result


if __name__ == '__main__':
    sources = json.load(sys.stdin)
    if not isinstance(sources, list):
        raise ValueError('Expected an array of Python source strings on stdin')
    outputs = []
    for i, source in enumerate(sources):
        try:
            outputs.append(translate(source))
        except (SyntaxError, ValueError) as error:
            raise ValueError(f'Python snippet {i}: {error}') from error
    json.dump(outputs, sys.stdout, ensure_ascii=False)
