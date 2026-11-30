"""Compare the in-course LeetCode solutions with small independent reference answers."""
import itertools
import json
import math
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / 'src/data/pattern-practice'


def rows(alphabet, lengths):
    for size in lengths:
        for row in itertools.product(alphabet, repeat=size):
            yield list(row)


def fixtures():
    samples = list(rows([1, 2, 3], range(1, 6)))
    yield 1929, [([row], row * 2) for row in samples]
    yield 1470, [([a + b, len(a)], [v for pair in zip(a, b) for v in pair])
                 for a in samples if len(a) <= 3 for b in samples if len(a) == len(b)]
    values = list(rows([-1, 0, 1, 3], range(1, 6)))
    yield 1480, [([row], [sum(row[:i]) for i in range(1, len(row) + 1)]) for row in values]
    shifts = rows([0, 1, 3, 5], range(1, 5))
    yield 2798, [([row, target], sum(h >= target for h in row)) for row in shifts for target in range(6)]
    yield 1342, [([n], n.bit_count() + max(0, n.bit_length() - 1)) for n in range(512)]
    yield 1281, [([n], math.prod(map(int, str(n))) - sum(map(int, str(n)))) for n in range(1, 1001)]
    words = ['a', 'b', 'aa', 'ab', 'ba', 'bb']
    yield 2942, [([row, c], [i for i, w in enumerate(row) if any(letter == c for letter in w)])
                 for row in rows(words, (1, 2, 3)) for c in 'abc']
    yield 2951, [([row], [i + 1 for i, (a, b, c) in enumerate(zip(row, row[1:], row[2:])) if max(a, c) < b])
                 for row in rows([1, 2, 3], range(3, 7))]
    yield 217, [([row], len(set(row)) != len(row)) for row in values]
    pairs = []
    for row in values:
        for target in range(-2, 7):
            matches = [[i, j] for i, j in itertools.combinations(range(len(row)), 2) if row[i] + row[j] == target]
            if len(matches) == 1:
                pairs.append(([row, target], matches[0]))
    yield 1, pairs
    strings = [''.join(row) for row in rows('ab', range(1, 7))]
    yield 28, [([text, pat], text.find(pat)) for text in strings for pat in strings if len(pat) <= 4]
    yield 459, [([s], any(s == s[:k] * (len(s) // k) for k in range(1, len(s)))) for s in strings]


def main():
    checkpoints = {}
    for file in sorted((DATA / 'definitions').glob('*.json')):
        for topic in json.loads(file.read_text()):
            for pattern in topic['patterns']:
                for lesson in pattern['lessons']:
                    if 'problemId' in lesson:
                        checkpoints.setdefault(lesson['problemId'], set()).add(lesson['source'])
    count = 0
    covered = set()
    for number, cases in fixtures():
        covered.add(number)
        for source in sorted(checkpoints[number]):
            doc = json.loads((DATA / 'lessons' / (source + '.json')).read_text())
            entry = doc['entryPoint']
            for solution in doc['solutions']:
                scope = {}
                exec(solution['pythonCode'], scope)
                run = getattr(scope['Solution'](), entry)
                for args, expected in cases:
                    result = run(*args)
                    if type(result) is not type(expected) or result != expected:
                        raise AssertionError((number, args, expected, result))
                runner = """
const assert = require('node:assert/strict');
const tests = JSON.parse(require('node:fs').readFileSync(0, 'utf8'));
for (const [args, expected] of tests) assert.deepEqual(checkpoint(...args), expected);
"""
                subprocess.run(['node', '-e', solution['code'] + '\nconst checkpoint = ' + entry + ';\n' + runner],
                               input=json.dumps(cases), text=True, check=True)
                count += len(cases)
    assert covered == checkpoints.keys(), f'Checkpoint reference cases out of sync: {covered ^ checkpoints.keys()}'
    print(f'{len(covered)} real checkpoints, {count:,} independent reference cases passed per language.')


if __name__ == '__main__':
    main()
