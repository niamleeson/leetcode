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
            if kind.lower() in ('deque', 'list', 'tuple', 'set', 'dict', 'defaultdict', 'str', 'counter'):
                return f'{val} is empty' if negative else f'{val} is not empty'
            if kind.endswith('Node'):
                return f'{val} is missing' if negative else f'{val} exists'
            if kind in ('int', 'float'):
                return f'{val} is zero' if negative else f'{val} is nonzero'
            if kind == 'bool':
                return f'{val} is false' if negative else f'{val} is true'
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
            if isinstance(pos, ast.Tuple):
                key = f'the key ({self.sequence(pos.elts)})'
            else:
                key = f'({v(pos)})' if isinstance(pos, (ast.BinOp, ast.IfExp)) else v(pos)
            if isinstance(node.value, ast.Subscript):
                return f'the entry at {key} in ({base})'
            return f'{base} at {key}'
        if isinstance(node, ast.BinOp):
            a, b = v(node.left), v(node.right)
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
                'random.choice': 'a random choice from {}', 'heapq.heappop': 'the smallest value removed from heap {}',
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
                'heapq.heappush': f'push {b} into heap {a}',
                'heapq.heapreplace': f'the smallest item removed from heap {a}, replacing it with {b}',
                'bisect.bisect_left': f'the insertion index for {b} before equal entries in sorted {a}',
                'bisect.bisect_right': f'the insertion index for {b} after equal entries in sorted {a}',
                'bisect.insort': f'insert {b} in sorted order into {a}',
                'int': f'{a} interpreted as a base-{b} integer',
            }
            if n == 2 and name in double:
                return double[name]
            if isinstance(node.func, ast.Attribute):
                obj = self.value(node.func.value)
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
            if isinstance(node, ast.Expr) and isinstance(node.value, ast.Constant) and isinstance(node.value.value, str):
                continue  # Docstrings do not perform an algorithm step.
            # Use a single blank line at major branches and function boundaries.
            if index and isinstance(node, (ast.For, ast.While, ast.ClassDef, ast.FunctionDef)):
                self.blank()
            self.statement(node, depth)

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
            self.blank()
        elif isinstance(node, ast.ClassDef):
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
                if kind:
                    self.container_kinds[dotted(t)] = kind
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
            if isinstance(node.op, ast.Add):
                emit(f'Add {value} to {target}')
            elif isinstance(node.op, ast.Sub):
                emit(f'Subtract {value} from {target}')
            else:
                emit(f'Set {target} to {v(ast.BinOp(node.target, node.op, node.value))}')
        elif isinstance(node, ast.Return):
            emit(f'Return {v(node.value)}' if node.value else 'Return to the caller')
        elif isinstance(node, (ast.Break, ast.Continue, ast.Pass)):
            emit({ast.Break: 'Exit this loop', ast.Continue: 'Continue with the next iteration', ast.Pass: 'Do nothing'}[type(node)])
        elif isinstance(node, ast.Delete):
            emit('Delete ' + together(self.target(x) for x in node.targets))
        elif isinstance(node, ast.Expr):
            action = v(node.value)
            if isinstance(node.value, ast.Constant) and node.value.value is Ellipsis:
                emit('The template leaves this step to the implementation')
            elif action.startswith('the result of calling '):
                emit('Call ' + action[len('the result of calling '):])
            elif action.startswith('the result of '):
                emit('Call ' + action[len('the result of '):])
            elif action.startswith('the first item removed from '):
                emit('Remove the first item from ' + action[len('the first item removed from '):])
            elif action.startswith('the last item removed from '):
                emit('Remove the last item from ' + action[len('the last item removed from '):])
            else:
                emit(title(action))
        elif isinstance(node, (ast.Import, ast.ImportFrom)):
            modules = together(x.name + (f' as {x.asname}' if x.asname else '') for x in node.names)
            emit(f'Use {modules}' + (f' from {node.module}' if isinstance(node, ast.ImportFrom) else ''))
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
