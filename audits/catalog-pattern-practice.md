# Catalog pattern practice audit

The November 7, 2026 snapshot contains 4,101 distinct numbered problems. All 4,101 have evidence for one or more of the teaching patterns. The practice directory has 33 topics and 241 ranked patterns. Each pattern has two to seven problems, with 570 distinct lessons across 750 placements. Of these, 290 lessons were written for this curriculum and 280 reuse an existing solution page.

## Frequency

The generator joins each official problem ID to its saved approach and implementations. Each topic defines its membership. For example, Queue includes breadth-first and 0–1 searches because queue operations are central to those approaches. Within a topic, a problem contributes at most once to a given pattern. The denominator includes every problem in the topic. A problem can contribute to several patterns.

The matched-problem list shows the evidence category for every ID. The full CSV includes all 4,101 IDs. The rankings measure occurrences supported by this particular catalog snapshot and its stored implementations. Some occurrences are foundational operations within larger algorithms. Other correct solutions can use different techniques.

## Progression

Reviewed the first problem and every adjacent pair in the 241 sequences, covering 509 transitions. For each transition we checked whether the next problem introduced a decision that could be exercised on a small input, whether its prerequisites had appeared already, and whether the hand trace explained the new decision.

| Area | Changes made during review |
| --- | --- |
| Sliding windows and queues | Mark the entries in a fixed window before expiring a candidate, then discard one dominated entry before updating both ends of a deque. |
| Binary search | Practice discarding one half and testing a single feasible group before searching over possible capacities. |
| Graphs and range queries | Determine the spare capacity in a single pipe before updating a flow path. Read the block width at a tiny Fenwick index before combining several blocks. |
| Scheduling and arithmetic | Compare two costs and test one ticket’s affordability before scanning a budget. Test a single divisor before listing divisors or factoring a number. |
| Functions and records | Read one labeled row before building a table. Practice one saved counter before creating two independent counters. |
| Random sampling | Make a one-draw replacement decision before keeping a sample uniform over a whole stream. |

The SQL, shell, concurrency and interactive topics use small JavaScript and Python exercises to model the relevant operation. For example, the concurrency lessons practice permitted state changes under a supplied event order. Learner testing would be needed to measure perceived difficulty or retention.

## Solution correctness

Every new exercise has examples, hints, reasoning, English pseudocode, a worked trace, JavaScript and Python implementations, and complexity with any symbols defined. Executed all 869 published cases for the 290 new lessons in both languages. The full build also executed the original lesson cases, for 2,399 cases per language across 919 lesson files.

Ran an additional 46,835 independently computed cases per language on the new solutions. Reference checks included exhaustive small graph walks, all legal split positions, brute-force interval and pair comparisons, queue and lock replay, table filtering and deduplication, fixed-seed permutations, exhaustive eight-bit masks, and reconstructing a base representation using descending place values. Inputs included ties, empty inputs where permitted, exact boundaries, missing branches, signed values, and zero.

The production browser check opens every ranked topic, verifies each lesson link in learning order, and checks each distinct solution page against its authored JavaScript and Python code. The navigation check confirms that the final lesson returns to the same pattern.

## Reproduce the catalog and page checks

```sh
python3 tools/pattern-practice/generate.py --check
npm run build
node tools/pattern-practice/browser-check.cjs http://127.0.0.1:5275/leetcode/
```

The browser check expects a running production preview and Playwright with Chrome available. Set `PLAYWRIGHT_PATH` when Playwright is installed outside the project. The build verifies the catalog rankings and runs the published solution examples offline.
