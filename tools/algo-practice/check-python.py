import asyncio
import contextlib
import inspect
import copy
import io
import json
import math
from pathlib import Path


def equivalent(result, expected):
    if isinstance(expected, bool):
        return type(result) is bool and result == expected
    if isinstance(expected, (float, int)):
        return type(result) in (float, int) and math.isclose(result, expected, rel_tol=1e-9, abs_tol=1e-9)
    if isinstance(expected, list):
        return isinstance(result, (tuple, list)) and len(result) == len(expected) and all(
            equivalent(a, b) for a, b in zip(result, expected)
        )
    if isinstance(expected, dict):
        return isinstance(result, dict) and result.keys() == expected.keys() and all(
            equivalent(result[key], value) for key, value in expected.items()
        )
    return result == expected


directory = Path(__file__).resolve().parents[2] / 'src/data/algo-practice/lessons'
checked = 0
pattern_lessons = directory.parents[1] / 'pattern-practice/lessons'
ranked_lessons = directory.parents[1] / 'most-solved/lessons'
daily_skills = directory.parents[1] / 'daily-questions/skills'
lesson_folders = (directory, pattern_lessons, ranked_lessons, daily_skills)
files = [file for folder in lesson_folders for file in sorted(folder.glob('*.json'))]
for file in files:
    doc = json.loads(file.read_text())
    for solution in doc['solutions']:
        for i, example in enumerate(doc['cases'], 1):
            namespace = {}
            exec(compile(solution['pythonCode'], file.name, 'exec'), namespace)
            with contextlib.redirect_stdout(io.StringIO()) as output:
                run = getattr(namespace['Solution'](), doc['entryPoint']) if 'entryPoint' in doc else namespace['solve']
                result = run(*copy.deepcopy(example['args']))
                if inspect.isawaitable(result):
                    result = asyncio.run(result)
            if doc.get('output') == 'prints':
                result = [json.loads(line) for line in output.getvalue().splitlines()]
            if not equivalent(result, example['want']):
                raise AssertionError(f"{file.stem} Python example {i}: {result!r} differs from {example['want']!r}")
            checked += 1
print(f'{checked} Python examples passed.')
