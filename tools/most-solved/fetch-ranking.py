"""Refresh the offline ranking from the public LeetCode US problem set and per-question statistics."""
import json
import time
from datetime import datetime, timezone
from pathlib import Path
import requests

ENDPOINT = 'https://leetcode.com/graphql/'
OUT = Path(__file__).with_name('accepted-snapshot.json')
SESSION = requests.Session()


def query(document):
    for attempt in range(5):
        try:
            response = SESSION.post(ENDPOINT, json={'query': document}, timeout=50)
            response.raise_for_status()
            result = response.json()
            if result.get('errors'):
                raise ValueError(result['errors'])
            return result['data']
        except requests.HTTPError as exc:
            if exc.response.status_code not in (429, 502, 503, 504) or attempt == 4:
                raise
            time.sleep(max(int(exc.response.headers.get('Retry-After', 0)), 2 ** attempt))
        except (requests.ConnectionError, requests.Timeout):
            if attempt == 4:
                raise
            time.sleep(2 ** attempt)


def main():
    counts = []
    while True:
        page = query('{questionList(categorySlug:"",limit:100,skip:%d,filters:{})'
                     '{totalNum data{questionFrontendId stats}}}' % len(counts))['questionList']
        if not page['data']:
            raise ValueError('Unexpected empty page in problem set')
        for problem in page['data']:
            count = json.loads(problem['stats'])['totalAcceptedRaw']
            if type(count) is not int or count < 0:
                raise ValueError(f"Invalid count for {problem['questionFrontendId']}")
            counts.append([int(problem['questionFrontendId']), count])
        if len(counts) >= page['totalNum']:
            break
    if len({number for number, _ in counts}) != len(counts) or len(counts) != page['totalNum']:
        raise ValueError('Incomplete or duplicated problem set')
    counts.sort(key=lambda row: (-row[1], row[0]))
    snapshot = dict(source=ENDPOINT, metric='totalAcceptedRaw', capturedAt=datetime.now(timezone.utc).isoformat(),
                    total=len(counts), counts=counts)
    temporary = OUT.with_suffix('.tmp')
    temporary.write_text(json.dumps(snapshot, separators=(',', ':')) + '\n')
    temporary.replace(OUT)
    print(f'Recorded exact accepted-submission counts for {len(counts)} numbered problems.')


if __name__ == '__main__':
    main()
