# Pattern practice progression audit

The subsequent [concept-by-concept prerequisite audit](pattern-prerequisites/README.md) examines the transition from each practice sequence to real LeetCode questions and records the repairs.

## November 29, 2026

Algo Practice opens directly to the 33 catalog topics. The 14 chapter-based courses, including the 268-lesson dynamic programming course, have their own NeetCode Algo Practice page.

| Curriculum check | Before | After |
| --- | ---: | ---: |
| Ranked pattern sequences | 241 | 259 |
| Distinct lesson pages | 570 | 803 |
| Lesson placements across sequences | 750 | 1,051 |

A lesson can serve as a prerequisite in more than one pattern. All 750 original topic, pattern and lesson combinations still resolve. The review changed the learning order or contents of 152 existing sequences and added 18 sequences. All 4,101 numbered problems in the November 7 catalog have at least one evidence-backed pattern match.

### Teaching sequence

For each original path, we inspected what a learner had to decide in the first exercise, which decisions carried over to the next exercise, and what the last exercise actually asked the learner to finish. We added exercises where a new decision had only been explained in prose, where the learner received partially prepared inputs without seeing how to build them, or where a sequence ended before its advertised task was complete.

| Pattern | What the learner now practices in order |
| --- | --- |
| Prefix-table string search | Count matching letters at one start, identify a reusable overlap, extend one table entry, build the complete table, and use it in a search after a mismatch. |
| Counting heads | Fill the one-coin row, work out the probability of two heads, add a coin, update all possible head counts for that coin, and repeat across several coins. |
| Complete word search | Practice legal moves and tracking used cells, then solve a whole grid search where a failed branch has to release its cells for the next attempt. |
| Heap-based scheduling | Choose by priority among eligible jobs, build the ready queue, then run several rounds in which new jobs become eligible and completed jobs leave the queue. |
| Bit transformations | Update two switches, choose a helper to flip one switch, light a helper needed in the target, construct a whole transformation, then use that construction to decide reachability. |
| Throttled callbacks | Compute a firing time, save the latest waiting call, then trace an entire schedule. An arrival exactly at the boundary and a waiting call carrying a null argument have explicit examples. |

### Catalog matching

We checked the ranking rules alongside the lessons. A suffix automaton tag alone no longer qualifies a problem for the sorted-suffix lesson. An ordinary breadth-first or depth-first search label alone does not demonstrate 0–1 BFS or an explicit stack. The expected running time of a retry loop is separate from calculating a weighted outcome. Narrow patterns were added for mechanisms such as trimming escaping boundary runs and recognizing a bit that survives every legal transformation. The [catalog census](../public/pattern-census.csv) records the resulting matches by problem ID.

### Verification

The production check ran 2,967 displayed examples in JavaScript and 2,967 in Python across the practice collections. Additional reference checks compared solutions against independently computed results. These included enumerating reachable bit rows of lengths one through five, exploring legal grid moves, computing small palindrome and substring results directly, and replaying timed events one tick at a time. The event tests caught a queued callback being lost when its argument was null. Both implementations and the two affected lesson walkthroughs were corrected.

The browser checks exercise the direct indexes, legacy bookmarks, chapter and lesson navigation, language switching, and the shared solution template. Data-frame, shell and concurrency exercises use JavaScript and Python models. The progression assessment is an editorial review of prerequisites. Individual learning speed and retention have not been measured.

## Initial catalog audit before the November 29 revision

The November 7, 2026 snapshot contains 4,101 distinct numbered problems. All 4,101 have evidence for one or more of the teaching patterns. The practice directory has 33 topics and 241 ranked patterns. Each pattern has two to seven problems, with 570 distinct lessons across 750 placements. Of these, 290 lessons were written for this curriculum and 280 reuse an existing solution page.

### Frequency

The generator joins each official problem ID to its saved approach and implementations. Each topic defines its membership. For example, Queue includes breadth-first and 0–1 searches because queue operations are central to those approaches. Within a topic, a problem contributes at most once to a given pattern. The denominator includes every problem in the topic. A problem can contribute to several patterns.

The matched-problem list shows the evidence category for every ID. The full CSV includes all 4,101 IDs. The rankings measure occurrences supported by this particular catalog snapshot and its stored implementations. Some occurrences are foundational operations within larger algorithms. Other correct solutions can use different techniques.

### Progression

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

### Solution correctness

Every new exercise has examples, hints, reasoning, English pseudocode, a worked trace, JavaScript and Python implementations, and complexity with any symbols defined. Executed all 869 published cases for the 290 new lessons in both languages. The full build also executed the original lesson cases, for 2,399 cases per language across 919 lesson files.

Ran an additional 46,835 independently computed cases per language on the new solutions. Reference checks included exhaustive small graph walks, all legal split positions, brute-force interval and pair comparisons, queue and lock replay, table filtering and deduplication, fixed-seed permutations, exhaustive eight-bit masks, and reconstructing a base representation using descending place values. Inputs included ties, empty inputs where permitted, exact boundaries, missing branches, signed values, and zero.

The production browser check opens every ranked topic, verifies each lesson link in learning order, and checks each distinct solution page against its authored JavaScript and Python code. The navigation check confirms that the final lesson returns to the same pattern.

### Reproduce the catalog and page checks

```sh
python3 tools/pattern-practice/generate.py --check
npm run build
node tools/pattern-practice/browser-check.cjs http://127.0.0.1:5275/leetcode/
```

The browser check expects a running production preview and Playwright with Chrome available. Set `PLAYWRIGHT_PATH` when Playwright is installed outside the project. The build verifies the catalog rankings and runs the published solution examples offline.
