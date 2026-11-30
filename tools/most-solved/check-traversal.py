"""Check the code shown in the traversal chapters against small independent answers."""
import itertools
import json
import math
import re
import subprocess
from pathlib import Path
from typing import List

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / 'src/data'


def read(path):
    return json.loads(path.read_text())


def rows(values, sizes):
    return [list(row) for n in sizes for row in itertools.product(values, repeat=n)]


def examples():
    yield 2235, [([a, b], a + b) for a in range(-5, 6) for b in range(-5, 6)]
    values = rows([-1, 0, 1], range(1, 5))
    yield 1480, [([a], [sum(a[:i]) for i in range(1, len(a) + 1)]) for a in values]
    yield 2798, [([a, t], len([v for v in a if v >= t])) for a in rows([0, 1, 2], range(1, 4)) for t in range(4)]
    yield 2529, [([sorted(a)], max(len([v for v in a if v > 0]), len([v for v in a if v < 0]))) for a in values]
    items = [['a', 'b', 'c'], ['b', 'c', 'a'], ['a', 'a', 'a']]
    yield 1773, [([items, key, value], len([r for r in items if r[j] == value]))
                 for j, key in enumerate(['type', 'color', 'name']) for value in 'abcd']
    words = ['aba', 'bb', 'cc', 'ab', 'a']
    yield 2942, [([list(w), ch], [i for i, s in enumerate(w) if ch in s])
                 for w in itertools.permutations(words, 3) for ch in 'abcd']
    yield 2778, [([a], sum(a[d - 1] ** 2 for d in range(1, len(a) + 1) if len(a) % d == 0))
                 for a in rows([1, 2, 3], range(1, 6))]
    yield 1920, [([p], [p[p[i]] for i in range(n)]) for n in range(1, 7) for p in itertools.permutations(range(n))]
    yield 1929, [([a], a + a) for a in rows([1, 2], range(1, 6))]
    yield 1470, [([a, len(a) // 2], [x for pair in zip(a[:len(a)//2], a[len(a)//2:]) for x in pair])
                 for a in rows([1, 2], [2, 4, 6])]
    yield 1342, [([n], n.bit_count() + max(0, n.bit_length() - 1)) for n in range(129)]
    def operations(a, b):
        if min(a, b) == 0:
            return 0
        hi, lo = max(a, b), min(a, b)
        return hi // lo + operations(lo, hi % lo)
    yield 2169, [([a, b], operations(a, b)) for a in range(15) for b in range(15)]
    # Construct complete messages from the three legal whole tokens instead of advancing a cursor.
    encoded = {}
    for n in range(1, 7):
        for tokens in itertools.product(('0', '10', '11'), repeat=n):
            word = ''.join(tokens)
            if word.endswith('0'):
                encoded[word] = tokens[-1] == '0'
    yield 717, [([[int(v) for v in word]], expected) for word, expected in encoded.items()]
    yield 243, [([w, 'a', 'b'], min(abs(i-j) for i,x in enumerate(w) if x=='a' for j,y in enumerate(w) if y=='b'))
                for w in rows('abc', range(2, 6)) if 'a' in w and 'b' in w]
    dominos = []
    for n in (2, 3, 4):
        for tiles in itertools.product([(1, 1), (1, 2), (2, 1), (2, 3)], repeat=n):
            costs = []
            for flips in itertools.product((0, 1), repeat=n):
                if any(len({tile[flip ^ side] for tile, flip in zip(tiles, flips)}) == 1 for side in [0, 1]):
                    costs.append(sum(flips))
            dominos.append(([list(t) for t in zip(*tiles)], min(costs, default=-1)))
    yield 1007, dominos
    yield 1358, [([''.join(s)], sum(set(s[i:j]) == set('abc') for j in range(1,n+1) for i in range(j)))
                 for n in range(3, 7) for s in itertools.product('abc', repeat=n)]
    yield 2444, [([a, lo, hi], sum(min(a[i:j]) == lo and max(a[i:j]) == hi for j in range(1,len(a)+1) for i in range(j)))
                 for a in rows([1, 2, 3], range(2, 6)) for lo, hi in ((1, 1), (1, 2), (1, 3), (2, 3), (3, 3))]


def main():
    track = read(DATA / 'most-solved/generated/tracks/iteration.json')
    targets = {s['problemId']: s for c in track['chapters'] for s in c['steps'] if 'problemId' in s}
    native = dict(re.findall(r'"(\d+)": "([^"]+)"', (DATA / 'solutions/manifest.ts').read_text()))
    total = 0
    checked = set()
    for i, cases in examples():
        source = targets[i].get('source')
        if source:
            path = next(p for group in ('most-solved', 'pattern-practice')
                        if (p := DATA / group / 'lessons' / (source + '.json')).exists())
            doc = read(path)
            name = doc['entryPoint']
            py, js = doc['solutions'][0]['pythonCode'], doc['solutions'][0]['code']
        else:
            doc = read(ROOT / 'public/solutions' / native[str(i)])
            py, js = doc['code'], doc['jsCode']
            name = re.search(r'    def (\w+)\(self', py)[1]
        scope = {'List': List, 'inf': math.inf}
        exec(py, scope)
        solve = getattr(scope['Solution'](), name)
        for args, expected in cases:
            value = solve(*json.loads(json.dumps(args)))
            assert type(value) is type(expected) and value == expected, (i, args, expected, value)
        runner = "\nconst tests = JSON.parse(require('node:fs').readFileSync(0,'utf8'));\n"
        runner += f"for (const [args,want] of tests) require('node:assert/strict').deepEqual({name}(...args),want);"
        subprocess.run(['node', '-e', js + runner], input=json.dumps(cases), text=True, check=True)
        total += len(cases)
        checked.add(i)
    assert set(targets) == checked
    print(f'{len(checked)} traversal applications passed {total:,} independent cases per language.')


if __name__ == '__main__':
    main()
