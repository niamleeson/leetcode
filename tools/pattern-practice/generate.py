"""Generate the topic rankings from the pinned public problem catalog, offline."""
import argparse
import ast
import csv
import io
import json
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / 'src/data/pattern-practice'
OUT = DATA / 'generated'
CATALOG = ROOT / 'tools/catalog'
BASE = 'https://niamleeson.github.io/leetcode/#/algo-practice/topic'
SLUG = re.compile(r'^[a-z0-9]+(?:-[a-z0-9]+)*$')


def read(path):
    return json.loads(path.read_text())


def compact(data):
    return json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n'


def require(condition, message):
    if not condition:
        raise ValueError(message)


def loop_signals(code):
    """Record loop shapes from a parsed implementation, excluding prose and comments."""
    if not code:
        return set()
    try:
        nodes = ast.walk(ast.parse(code))
    except SyntaxError:
        return set()
    signals = set()
    for node in nodes:
        if isinstance(node, ast.While) and not isinstance(node.test, ast.Constant):
            signals.add('repeat-while')
        if not isinstance(node, (ast.For, ast.comprehension)):
            continue
        it = node.iter
        if isinstance(it, (ast.Name, ast.Subscript)):
            signals.add('iterate-items')
        if isinstance(it, ast.Call) and isinstance(it.func, ast.Name):
            if it.func.id == 'enumerate':
                signals.add('index-and-value')
            if it.func.id == 'range' and 1 <= len(it.args) <= 2:
                signals.add('visit-index-range')
    return signals


def build():
    snapshot = read(CATALOG / 'official-snapshot.json')
    docs = ROOT / 'public' / read(CATALOG / 'coverage.json')['contentBase']
    metadata = (ROOT / 'src/data/catalog/metadata.ts').read_text()
    study_topics = {p['id']: set(p['topics']) for batch in re.findall(
        r'^const batch\d+: Problem\[\] = (.+);$', metadata, re.M) for p in json.loads(batch)}
    questions = {}
    names = {}
    for q in snapshot['questions']:
        number = int(q['questionFrontendId'])
        require(number not in questions, f'Duplicate official ID {number}')
        doc = read(docs / f'{number}.json')
        require(doc['id'] == number, f'Incorrect local document {number}')
        tags = {t['slug']: t['name'] for t in q['topicTags']}
        names.update(tags)
        # The quoted brainstorming often names a rejected alternative. Keep the actual approach.
        body = '\n'.join(line for line in doc['explanationMarkdown'].splitlines() if not line.lstrip().startswith('>'))
        body = re.split(r'(?im)^\s*(?:#+\s*|\*\*)?(?:similar|related) (?:problems|questions)\b', body)[0]
        if not body.strip():
            # Some imports contain only the editorial's thinking box. Its last paragraph summarizes the solution.
            paragraphs = re.split(r'\n>\s*\n', doc['explanationMarkdown'])
            body = paragraphs[-1].replace('\n> ', ' ').lstrip('> ')
        body = re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', body)
        prose = ' '.join((doc['approachTitle'] + '\n' + body).split())
        code = {s['language']: s['code'] for s in doc['solutions']}
        questions[number] = (q['title'], tags.keys(), study_topics[number], prose, code, loop_signals(code.get('python')))
    require(len(questions) == snapshot['total'] and len(questions) >= 4000, 'Incomplete snapshot')
    require(questions.keys() == study_topics.keys(), 'Metadata and snapshot disagree')
    catalog_labels = set.union(*study_topics.values())
    new_lessons = {f.stem for f in (DATA / 'lessons').glob('*.json')}
    old_lessons = {f.stem for f in (ROOT / 'src/data/algo-practice/lessons').glob('*.json')}
    require(not new_lessons & old_lessons, 'Lesson source names must be unique')
    outputs, directory, used, all_members, all_matched = {}, [], set(), set(), set()
    all_placements = 0
    evidence_rows = {i: [] for i in questions}
    topics = [t for file in sorted((DATA / 'definitions').glob('*.json')) for t in read(file)]
    require(len(topics) == len({t['slug'] for t in topics}), 'Duplicate topic')
    reviewed_file = DATA / 'reviewed.json'
    reviewed = read(reviewed_file) if reviewed_file.exists() else {}
    official_count = sum(bool(q[1]) for q in questions.values())

    def rules(entry):
        require(not (set(entry.get('tags', [])) - names.keys()), f"Unknown official tag in {entry['slug']}")
        require(set(entry.get('catalogTopics', [])) <= catalog_labels, f"Unknown catalog label in {entry['slug']}")
        expressions = [re.compile(expr, re.I) for expr in entry.get('terms', [])]
        code_terms = {lang: re.compile(expr, re.I | re.S) for lang, expr in entry.get('codeTerms', {}).items()}
        signals = set(entry.get('signals', []))
        require(signals <= {'iterate-items', 'index-and-value', 'visit-index-range', 'repeat-while'}, f"Unknown code signal in {entry['slug']}")
        tags, labels = set(entry.get('tags', [])), set(entry.get('catalogTopics', []))

        def evidence(row):
            _, official, study, text, code, shapes = row
            return (int(bool(tags.intersection(official))) |
                    (2 if any(e.search(text) for e in expressions) else 0) |
                    (4 if labels.intersection(study) else 0) |
                    (16 if signals & shapes or any(expr.search(code.get(l, '')) for l, expr in code_terms.items()) else 0))
        return evidence

    md_topics = {}
    lesson_outline = {}
    for topic in topics:
        slug = topic['slug']
        require(SLUG.fullmatch(slug), slug)
        patterns = topic['patterns']
        require(patterns and len(patterns) == len({p['slug'] for p in patterns}), slug)
        membership = rules(topic)
        reviewed_topic = reviewed.get(slug, {})
        known_slugs = {p['slug'] for p in patterns}
        require(set(reviewed_topic) <= known_slugs, f'Unknown reviewed pattern in {slug}')
        manual = {key: set(ids) for key, ids in reviewed_topic.items()}
        reviewed_ids = set().union(*manual.values())
        require(reviewed_ids <= questions.keys(), f'Unknown reviewed ID in {slug}')
        members = {i: q for i, q in questions.items() if membership(q) or i in reviewed_ids}
        ranked, classified = [], set()
        for pattern in patterns:
            route = pattern['slug']
            require(SLUG.fullmatch(route), route)
            match = rules(pattern)
            evidence = []
            for i, q in sorted(members.items()):
                flags = match(q) | (8 if i in manual.get(route, set()) else 0)
                if flags:
                    evidence.append([i, flags])
                    classified.add(i)
                    evidence_rows[i].append(f"{slug}/{route}")
            require(evidence, f'No catalog evidence for {slug}/{route}')
            lessons = pattern['lessons']
            refs = [l['source'] for l in lessons]
            require(len(refs) == len(set(refs)) and len(refs) >= 2, f'Need distinct graduated lessons for {slug}/{route}')
            for lesson in lessons:
                require(SLUG.fullmatch(lesson['source'].replace('--', '-')) and lesson['title'].strip(), f'Bad lesson in {route}')
                if 'problemId' in lesson:
                    real = questions.get(lesson['problemId'])
                    require(real and lesson['title'] == real[0], f"Incorrect LeetCode checkpoint in {route}: {lesson}")
                require(lesson['source'] in new_lessons | old_lessons, f"Missing lesson {lesson['source']}")
            used.update(refs)
            all_placements += len(lessons)
            ranked.append(dict(slug=route, title=pattern['title'], lessons=lessons, matches=evidence,
                               **({'introduction': pattern['introduction']} if pattern.get('introduction') else {})))
        ranked.sort(key=lambda p: (-len(p['matches']), p['title']))
        all_members.update(members)
        all_matched.update(classified)
        official = Counter(tag for row in members.values() for tag in row[1])
        detail = dict(slug=slug, title=topic['title'], count=len(members), classified=len(classified), patterns=ranked,
                      topicTags=[names[t] for t in topic.get('tags', [])], catalogLabels=topic.get('catalogTopics', []),
                      usesApproach=bool(topic.get('terms')), usesCode=bool(topic.get('signals') or topic.get('codeTerms')),
                      reviewedAdditions=sum(not membership(questions[i]) for i in reviewed_ids),
                      problems={i: q[0] for i, q in sorted(members.items())},
                      official=sorted([[names[tag], n] for tag, n in official.items()], key=lambda pair: (-pair[1], pair[0])))
        outputs[OUT / 'topics' / f'{slug}.json'] = compact(detail)
        lesson_outline[slug] = dict(slug=slug, title=topic['title'], patterns=[
            dict(slug=p['slug'], title=p['title'], lessons=p['lessons']) for p in ranked
        ])
        directory.append(dict(slug=slug, title=topic['title'], count=len(members), patterns=len(ranked)))
        lines = [f"## {topic['title']}", '', f"{len(members):,} problems in this topic. {len(classified):,} match at least one teaching pattern.", '']
        for p in ranked:
            warmups = sum('problemId' not in lesson for lesson in p['lessons'])
            problem_count = len({lesson['problemId'] for lesson in p['lessons'] if 'problemId' in lesson})
            lines += [f"### {p['title']}", '', f"Warm-ups: {warmups} · LeetCode problems in the sequence: {problem_count} · Catalog matches: {len(p['matches']):,}", '']
            for j, l in enumerate(p['lessons'], 1):
                label = f"#{l['problemId']} " if 'problemId' in l else ''
                lines.append(f"{j}. [{label}{l['title']}]({BASE}/{slug}?pattern={p['slug']}&lesson={l['source']})")
            lines.append('')
        md_topics[slug] = '\n'.join(lines)
    require(set(reviewed) <= {t['slug'] for t in topics}, 'Unknown reviewed topic')
    require(new_lessons <= used, 'Unreachable lessons: ' + str(sorted(new_lessons - used)))
    directory.sort(key=lambda t: (-t['count'], t['title']))
    outputs[OUT / 'lesson-list.json'] = compact([lesson_outline[t['slug']] for t in directory])
    result = dict(date=snapshot['fetchedAt'][:10], total=len(questions), tagged=official_count,
                  topics=directory, patterns=sum(t['patterns'] for t in directory), lessons=len(used),
                  newLessons=len(new_lessons), placements=all_placements, inTopics=len(all_members), matched=len(all_matched))
    outputs[OUT / 'index.json'] = compact(result)
    census = io.StringIO()
    writer = csv.writer(census, lineterminator='\n')
    writer.writerow(['Problem ID', 'Title', 'Official tags', 'Teaching patterns with evidence'])
    for i, row in sorted(questions.items()):
        writer.writerow([i, row[0], ' | '.join(sorted(names[tag] for tag in row[1])), ' | '.join(sorted(evidence_rows[i]))])
    outputs[ROOT / 'public/pattern-census.csv'] = census.getvalue()
    intro = (f"# LeetCode patterns by topic\n\n{len(questions):,} distinct numbered problems in the "
             f"{result['date']} catalog snapshot. {result['patterns']} ranked pattern sequences, {len(used)} distinct practice problems. "
             f"{len(all_matched):,} catalog problems have evidence for at least one of these sequences.\n\n"
             "Numbered LeetCode problems appear at their place in each sequence. The warm-up count covers the remaining steps. "
             "Each catalog-match count is the number of distinct problems in that topic whose official tags, saved approach text, "
             "catalog metadata, implementation, or individual review support that pattern. A problem can appear in several rows. "
             "Counts measure evidence in this snapshot. Alternative solutions may use additional patterns. "
             "Lessons within each row are listed in prerequisite order.\n\n")
    outputs[ROOT / 'public/pattern-practice-list.md'] = intro + '\n'.join(md_topics[t['slug']] for t in directory)
    return outputs, result


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    options = parser.parse_args()
    outputs, index = build()
    for path, contents in outputs.items():
        if options.check:
            require(path.exists() and path.read_text() == contents, f'Run python3 tools/pattern-practice/generate.py for {path}')
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(contents)
    require(set((OUT / 'topics').glob('*.json')) <= outputs.keys(), 'Obsolete generated topic')
    print(f"{index['total']} catalog problems; {len(index['topics'])} topics; {index['patterns']} pattern sequences; "
          f"{index['lessons']} distinct lessons ({index['newLessons']} new); {index['matched']} problems with pattern evidence.")
