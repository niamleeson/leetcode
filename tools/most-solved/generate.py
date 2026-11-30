"""Build the prerequisite-first study path from the frozen ranking and individually authored placements."""
import argparse
import heapq
import json
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
INPUT = Path(__file__).resolve().parent
DATA = ROOT / 'src/data'
OUT = DATA / 'most-solved/generated'
DIFFICULTIES = ['Easy', 'Medium', 'Hard']
TOPICS = ('iteration math simulation arrays-hashing strings sorting two-pointers sliding-window '
          'bits matrix linked-list stack queue binary-search intervals greedy trees heaps '
          'backtracking graphs prefix-trees dynamic-programming range-queries design '
          'geometry probability games interactive javascript database tables concurrency shell').split()
# Order these introductions ahead of other applications at their level within the same topic.
INTRODUCTIONS = [2235, 2798, 1480, 1929, 1470, 2942, 1342, 1281, 412, 217, 242, 387, 121, 1, 238,
                 26, 27, 283, 344, 125, 167, 15, 18, 20, 682, 739, 496, 70, 198, 213, 62, 63, 64,
                 104, 100, 102, 226, 110, 543, 141, 876, 206, 21, 704, 35, 278, 74, 33, 3, 209,
                 56, 57, 703, 215, 1971, 733, 200, 695, 207, 210, 743, 322, 518, 78, 46, 39]


def read(path):
    return json.loads(path.read_text())


def chapter_tracks(catalog, buckets, topic_names, titles):
    directory, files, applications = [], {}, {}
    specs = {p.stem: read(p) for p in (INPUT / 'tracks').glob('*.json')}
    local = {p.stem: read(p) for p in (DATA / 'most-solved/lessons').glob('*.json')}
    by_problem = {i: slug for slug, bucket in buckets.items() for i in bucket['units']}
    used_local = set()
    assert specs.keys() == buckets.keys(), 'Every ranked topic needs a chapter plan'
    for slug in TOPICS:
        if slug not in specs:
            continue
        spec, units = specs[slug], buckets[slug]['units']
        chapters, taught, placed = [], set(), set()
        solutions = spec.get('courseSolutions', {})
        extras = spec.get('before', {})
        assert all(int(i) in units for i in [*solutions, *extras, *spec.get('introduce', {})])
        count = 0
        for group in spec['chapters']:
            steps = []

            def add_lesson(ref, review_for=None):
                nonlocal count
                assert ref in titles or ref in local, (slug, ref)
                assert (ref in taught) == bool(review_for), (slug, ref)
                taught.add(ref)
                count += 1
                if ref in local:
                    used_local.add(ref)
                    title = local[ref]['solutions'][0]['title']
                else:
                    title = titles[ref]
                steps.append(dict(slug=f'revisit-{review_for}-{ref}' if review_for else ref,
                                  title=title, number=str(count), source=ref))

            for ref in group.get('applications', group.get('steps', [])):
                if isinstance(ref, str):
                    add_lesson(ref)
                    continue
                assert ref in units and ref not in placed, (slug, ref)
                unit = units[ref]
                step = dict(slug=f'leetcode-{ref}', title=catalog[ref]['title'].strip(), number=f'#{ref}', problemId=ref)
                if 'applications' in group:
                    warmups = list(dict.fromkeys([*spec.get('introduce', {}).get(str(ref), []), *unit['warmups'], *extras.get(str(ref), [])]))
                    for source in warmups:
                        if source not in taught:
                            add_lesson(source)
                    if not steps:
                        # Open a new chapter with its most specific previously taught exercise.
                        add_lesson(warmups[-1], review_for=ref)
                    step['preparation'] = dict(question=unit['question'], answer=unit['answer'],
                                               warmups=warmups, earlier=[dict(id=p, title=catalog[p]['title'].strip(), topic=by_problem[p])
                                                                        for p in unit['earlier']])
                assert not (set(unit['earlier']) & (units.keys() - placed)), (slug, ref, 'prerequisite out of order')
                placed.add(ref)
                source = solutions.get(str(ref))
                if source:
                    if source in local:
                        used_local.add(source)
                        doc = local[source]
                    else:
                        doc = read(DATA / 'pattern-practice/lessons' / (source + '.json'))
                    assert doc['entryPoint'] and doc['solutions'][0]['pythonCode'], ref
                    step['source'] = source
                applications[ref] = dict(topic=slug, chapter=len(chapters) + 1)
                steps.append(step)
            assert group['bridge'] and steps[0].get('source') and not steps[0].get('problemId') and steps[-1].get('problemId')
            chapters.append(dict(title=group['title'], bridge=group['bridge'], steps=steps))
        assert placed == units.keys(), (slug, 'missing ranked problems', units.keys() - placed)
        directory.append(dict(slug=slug, title=topic_names[slug], challenges=len(placed),
                              chapters=len(chapters), lessons=count, focus=spec['focus']))
        files[OUT / 'tracks' / (slug + '.json')] = dict(chapters=chapters)
    assert used_local == local.keys(), ('Unreachable ranked lessons', local.keys() - used_local)
    assert len(applications) == 1000
    files[OUT / 'directory.json'] = directory
    files[OUT / 'chapter-locations.json'] = applications
    return files


def build():
    ranking = read(INPUT / 'accepted-snapshot.json')
    counts = ranking['counts']
    assert ranking['metric'] == 'totalAcceptedRaw' and len(counts) == ranking['total']
    assert len(dict(counts)) == len(counts) >= 1000
    assert all(type(n) is int and n >= 0 for _, n in counts)
    assert counts == sorted(counts, key=lambda v: (-v[1], v[0]))
    ranks = {i: (r, n) for r, (i, n) in enumerate(counts[:1000], 1)}
    catalog = {int(p['questionFrontendId']): p for p in read(ROOT / 'tools/catalog/official-snapshot.json')['questions']}
    catalog_dir = ROOT / 'public' / read(ROOT / 'tools/catalog/coverage.json')['contentBase']
    titles = {}
    skills = {}
    topic_names = {}
    for t in read(DATA / 'pattern-practice/generated/lesson-list.json'):
        topic_names[t['slug']] = t['title']
        for p in t['patterns']:
            skills[t['slug'] + '/' + p['slug']] = p['title']
            for lesson in p['lessons']:
                if 'problemId' not in lesson:
                    titles[lesson['source']] = lesson['title']
    for track in (DATA / 'algo-practice/tracks').glob('*.json'):
        for chapter in read(track)['chapters']:
            for step in chapter['steps']:
                if step.get('source'):
                    titles.setdefault(step['source'], step['title'])
    units = {}
    skill_counts = Counter()
    drills = set()
    prompts = set()
    for line in (INPUT / 'placements.txt').read_text().splitlines():
        number, keys, sources, prompt, answer = line.split('|')
        i = int(number)
        keys, sources = keys.split(), sources.split()
        assert i in ranks and i not in units and keys and sources, number
        assert set(keys) <= skills.keys() and len(set(keys)) == len(keys), number
        assert set(sources) <= titles.keys() and len(set(sources)) == len(sources), (number, set(sources) - titles.keys())
        assert prompt not in prompts and prompt and answer, number
        prompts.add(prompt)
        saved = read(catalog_dir / f'{i}.json')
        assert saved['id'] == i and saved['descriptionHtml'] and saved['solutions'], number
        units[i] = dict(skills=keys, warmups=sources, question=prompt, answer=answer)
        drills.update(sources)
        skill_counts.update(keys)
    assert set(units) == set(ranks), ('missing', ranks.keys() - units.keys())
    for source in drills:
        paths = [DATA / d / 'lessons' / (source + '.json') for d in ('algo-practice', 'pattern-practice')]
        doc = read(next(path for path in paths if path.is_file()))
        assert doc['descriptionMarkdown'] and doc['solutions'], source
    def topic(i):
        return units[i]['skills'][0].split('/')[0]
    def order(i):
        return (DIFFICULTIES.index(catalog[i]['difficulty']), TOPICS.index(topic(i)),
                INTRODUCTIONS.index(i) if i in INTRODUCTIONS else len(INTRODUCTIONS),
                units[i]['skills'][0], len(units[i]['warmups']), ranks[i][0])
    earlier = {}
    dependents = defaultdict(list)
    remaining = Counter()
    for line in (INPUT / 'earlier-problems.txt').read_text().splitlines():
        i, *parents = map(int, line.split())
        assert i in units and i not in earlier and parents and len(set(parents)) == len(parents), i
        assert all(p in units and DIFFICULTIES.index(catalog[p]['difficulty']) <= DIFFICULTIES.index(catalog[i]['difficulty'])
                   for p in parents), i
        earlier[i] = parents
        remaining[i] = len(parents)
        for parent in parents:
            dependents[parent].append(i)
    ready = [(order(i), i) for i in units if not remaining[i]]
    heapq.heapify(ready)
    sequence = []
    while ready:
        _, i = heapq.heappop(ready)
        sequence.append(i)
        for child in dependents[i]:
            remaining[child] -= 1
            if not remaining[child]:
                heapq.heappush(ready, (order(child), child))
    assert len(sequence) == len(units), ('Cyclic learning dependencies', set(units) - set(sequence))
    assert all(i in earlier for i in units if catalog[i]['difficulty'] == 'Hard'), 'Missing Hard bridge'
    summary = []
    chapters = defaultdict(lambda: {'titles': {}, 'units': {}})
    taught = set()
    for i in sequence:
        unit = units[i]
        fresh = [s for s in unit['warmups'] if s not in taught]
        taught.update(fresh)
        rank, accepted = ranks[i]
        summary.append(dict(id=i, title=catalog[i]['title'].strip(), difficulty=catalog[i]['difficulty'], rank=rank,
                            accepted=accepted, skills=unit['skills'], first=fresh[0] if fresh else None))
        chapter = chapters[topic(i)]
        chapter['titles'].update({s: titles[s] for s in unit['warmups']})
        chapter['units'][i] = dict(earlier=earlier.get(i, []), warmups=unit['warmups'], fresh=fresh, question=unit['question'], answer=unit['answer'])
    assert taught == drills
    index = dict(capturedAt=ranking['capturedAt'], topicNames={t: topic_names[t] for t in TOPICS if t in chapters},
                 skillNames={s: skills[s] for s in sorted(skill_counts)}, problems=summary)
    artifacts = {OUT / 'index.json': index, OUT / 'pattern-counts.json': dict(sorted(skill_counts.items()))}
    artifacts.update({OUT / 'topics' / (t + '.json'): data for t, data in chapters.items()})
    print(f'{len(units):,} distinct ranked problems, {len(prompts):,} individual decisions, {len(taught)} coding lessons, '
          f'{len(skill_counts)} concepts and {len(chapters)} primary topics.')
    artifacts.update(chapter_tracks(catalog, chapters, topic_names, titles))
    return artifacts


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    artifacts = build()
    for path, data in artifacts.items():
        content = json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n'
        if args.check:
            if not path.is_file() or path.read_text() != content:
                raise SystemExit(f'Stale curriculum file: {path.relative_to(ROOT)}')
        else:
            path.parent.mkdir(exist_ok=True, parents=True)
            path.write_text(content)
    if set((OUT / 'topics').glob('*.json')) - artifacts.keys():
        raise SystemExit('Unexpected generated topic files')
