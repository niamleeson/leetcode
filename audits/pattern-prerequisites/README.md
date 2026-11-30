# Algo Practice prerequisite audit

## What the old sequence asked the learner to do

The previous audit measured coverage, example correctness and working links. It did not establish that completing a pattern prepared someone for the real problems listed under it. The NeetCode courses insert named LeetCode problems between exercises and include them in previous/next navigation. In the Algo Practice baseline, all 259 patterns ended at a practice exercise. Every real catalog problem was in a separate, problem-number-ordered list. Even a practice exercise with the same name as the real problem did not take the learner through the actual question.

This review covers the 259 patterns present in commit [7e4c0e4d](https://github.com/niamleeson/leetcode/tree/7e4c0e4d9426b3f1a4db568746624924cd518907). For each pattern I compared the exercises, the first real question offered, and a saved implementation, then recorded a specific missing decision, different approach, or appropriate insertion point. The 259 handoffs lead to 212 distinct first problems. A problem can be suitable in one path and premature in another. Examples include Two Sum after a one-pass partner lookup versus Two Sum after merely reporting a position, and KMP after building a prefix table versus KMP after testing literal matches.

Across the 11,712 pattern-to-problem references, I counted difficulty for every link. For the individual implementation review, I inspected the first handoff for each pattern and selected additional difficult references below. Of the first handoffs, **61 were Easy, 150 Medium and 48 Hard**. Difficulty labels help locate surprises. The implementation determines which decisions the learner actually needs to practice.

## Rebuilt learning sequences

These six paths now teach their prerequisites and interleave two actual LeetCode problems each. The real problem opens with its catalog statement and examples, a course-specific JavaScript and Python solution, and the same previous/next controls as the smaller exercises. Catalog references have a separate destination on each topic page.

| Sequence | First real application | Next decision practiced before the second application | Second real application |
| --- | --- | --- | --- |
| [Visit a range of positions](https://niamleeson.github.io/leetcode/#/algo-practice/topic/iteration?pattern=indices) | [#1929 Concatenation of Array](https://niamleeson.github.io/leetcode/#/algo-practice/topic/iteration?pattern=indices&lesson=range-concatenation) | Read the corresponding pair from the halves and append its two values in order. | [#1470 Shuffle the Array](https://niamleeson.github.io/leetcode/#/algo-practice/topic/iteration?pattern=indices&lesson=range-shuffle) |
| [Visit collection items in order](https://niamleeson.github.io/leetcode/#/algo-practice/topic/iteration?pattern=values) | [#1480 Running Sum of 1d Array](https://niamleeson.github.io/leetcode/#/algo-practice/topic/iteration?pattern=values&lesson=range-running-sum) | Apply an inclusive threshold to one employee, then decide whether that employee increments the count. | [#2798 Number of Employees Who Met the Target](https://niamleeson.github.io/leetcode/#/algo-practice/topic/iteration?pattern=values&lesson=range-count-employees) |
| [Repeat while a condition holds](https://niamleeson.github.io/leetcode/#/algo-practice/topic/iteration?pattern=condition) | [#1342 Number of Steps to Reduce a Number to Zero](https://niamleeson.github.io/leetcode/#/algo-practice/topic/iteration?pattern=condition&lesson=range-reduce-to-zero) | Extract and drop one decimal digit, accumulate its sum, and then accumulate its product. | [#1281 Subtract the Product and Sum of Digits of an Integer](https://niamleeson.github.io/leetcode/#/algo-practice/topic/iteration?pattern=condition&lesson=range-digit-difference) |
| [Carry the position alongside each value](https://niamleeson.github.io/leetcode/#/algo-practice/topic/iteration?pattern=positions-and-values) | [#2942 Find Words Containing Character](https://niamleeson.github.io/leetcode/#/algo-practice/topic/iteration?pattern=positions-and-values&lesson=range-word-indices) | Find the legal interior indices, then test both neighbors of one candidate. | [#2951 Find the Peaks](https://niamleeson.github.io/leetcode/#/algo-practice/topic/iteration?pattern=positions-and-values&lesson=range-find-peaks) |
| [Membership and key lookup](https://niamleeson.github.io/leetcode/#/algo-practice/topic/arrays-hashing?pattern=membership-and-key-lookup) | [#217 Contains Duplicate](https://niamleeson.github.io/leetcode/#/algo-practice/topic/arrays-hashing?pattern=membership-and-key-lookup&lesson=membership-duplicate) | Compute one complementary value, store its earlier position, and look it up before inserting the current value. | [#1 Two Sum](https://niamleeson.github.io/leetcode/#/algo-practice/topic/arrays-hashing?pattern=membership-and-key-lookup&lesson=membership-two-sum) |
| [Reuse a prefix after a mismatch](https://niamleeson.github.io/leetcode/#/algo-practice/topic/strings?pattern=reuse-a-prefix-after-a-mismatch) | [#28 Find the Index of the First Occurrence in a String](https://niamleeson.github.io/leetcode/#/algo-practice/topic/strings?pattern=reuse-a-prefix-after-a-mismatch&lesson=prefix-search-first-occurrence) | Turn the longest final border into a shift and test whether that shift fills the word in complete copies. | [#459 Repeated Substring Pattern](https://niamleeson.github.io/leetcode/#/algo-practice/topic/strings?pattern=reuse-a-prefix-after-a-mismatch&lesson=prefix-search-repeated) |

### Additional checks farther down the old reference lists

| Reference | Decision missing from the earlier exercises |
| --- | --- |
| [#37 Sudoku Solver](https://niamleeson.github.io/leetcode/#/problem/37) under membership | Membership rejects a used digit. The solver also builds three sets of constraints, chooses a candidate, and undoes changes to the board and all three sets when a later square fails. |
| [#32 Longest Valid Parentheses](https://niamleeson.github.io/leetcode/#/problem/32) under bracket matching | Matching pairs does not measure a span. The algorithm saves indices and sets a new boundary after an unmatched close. On “)()”, that first close establishes the boundary for a length-two answer. |
| [#1397 Find All Good Strings](https://niamleeson.github.io/leetcode/#/problem/1397) under prefix fallback | A failure table updates one matched prefix. The solution also counts completions between lower and upper lexical bounds and rejects any branch that finishes the forbidden word. |
| [#632 Smallest Range Covering Elements from K Lists](https://niamleeson.github.io/leetcode/#/problem/632) under heap merging | Choosing the smallest current head is one operation. A candidate range also needs the largest current head and one representative from every list. Once one list is exhausted, no later range can be complete. |
| [#480 Sliding Window Median](https://niamleeson.github.io/leetcode/#/problem/480) under fixed-width windows | Subtracting the outgoing value from a total cannot recover a median. The saved solution removes one occurrence from an ordered collection and reads one or two middle ranks. |
| [#465 Optimal Account Balancing](https://niamleeson.github.io/leetcode/#/problem/465) under take/skip | The solver first nets balances, finds zero-sum subsets, and considers partitions into smaller subsets. Enumerating combinations alone does not price a settlement. |

## Individual findings

The six rebuilt sequences are marked in their topic reports. The other 253 have individual audit findings and suggested teaching steps. Those suggestions are curriculum work still to be implemented. A reference match elsewhere in a topic is not a readiness claim.

| Topic | Pattern handoffs reviewed | First links (Easy / Medium / Hard) | Sequences rebuilt |
| --- | ---: | --- | ---: |
| [Traversal & Indexing](iteration.md) | 4 | 1 / 3 / 0 | 4 |
| [Arrays & Hashing](arrays-hashing.md) | 10 | 5 / 5 / 0 | 1 |
| [Strings](strings.md) | 14 | 5 / 7 / 2 | 1 |
| [Arithmetic & Number Theory](math.md) | 21 | 7 / 13 / 1 | 0 |
| [Dynamic Programming](dynamic-programming.md) | 16 | 0 / 10 / 6 | 0 |
| [Sorting](sorting.md) | 11 | 1 / 9 / 1 | 0 |
| [Greedy](greedy.md) | 14 | 1 / 12 / 1 | 0 |
| [Binary Search](binary-search.md) | 7 | 1 / 5 / 1 | 0 |
| [Database](database.md) | 8 | 4 / 4 / 0 | 0 |
| [Queue](queue.md) | 4 | 3 / 0 / 1 | 0 |
| [Bit Manipulation](bits.md) | 5 | 0 / 5 / 0 | 0 |
| [Matrices](matrix.md) | 6 | 0 / 6 / 0 | 0 |
| [Trees](trees.md) | 8 | 2 / 5 / 1 | 0 |
| [Two Pointers](two-pointers.md) | 7 | 3 / 4 / 0 | 0 |
| [Graphs](graphs.md) | 18 | 0 / 10 / 8 | 0 |
| [Simulation](simulation.md) | 14 | 6 / 4 / 4 | 0 |
| [Heaps & Priority Queues](heaps.md) | 6 | 0 / 1 / 5 | 0 |
| [Stack](stack.md) | 5 | 3 / 1 / 1 | 0 |
| [Sliding Window](sliding-window.md) | 5 | 0 / 3 / 2 | 0 |
| [Backtracking & Recursion](backtracking.md) | 8 | 0 / 7 / 1 | 0 |
| [Range Queries](range-queries.md) | 6 | 0 / 2 / 4 | 0 |
| [Data Structure Design](design.md) | 6 | 2 / 4 / 0 | 0 |
| [Linked List](linked-list.md) | 7 | 1 / 5 / 1 | 0 |
| [DataFrames](tables.md) | 7 | 6 / 0 / 1 | 0 |
| [JavaScript Fundamentals](javascript.md) | 17 | 3 / 12 / 2 | 0 |
| [Geometry](geometry.md) | 4 | 1 / 2 / 1 | 0 |
| [Tries](prefix-trees.md) | 2 | 0 / 1 / 1 | 0 |
| [Game Strategy](games.md) | 2 | 1 / 1 / 0 | 0 |
| [Intervals & Sweep Line](intervals.md) | 4 | 1 / 1 / 2 | 0 |
| [Interactive Problems](interactive.md) | 3 | 2 / 0 / 1 | 0 |
| [Probability & Sampling](probability.md) | 5 | 0 / 5 / 0 | 0 |
| [Concurrency](concurrency.md) | 2 | 1 / 1 / 0 | 0 |
| [Shell & Text Processing](shell.md) | 3 | 1 / 2 / 0 | 0 |

## Verification

The twelve in-course real solutions run against 15,442 independent reference cases per language. Reference answers include exhaustive pair enumeration for Two Sum, a direct substring search for KMP, testing all candidate periods for repeated strings, and checking adjacent triples for peaks. The build also runs each practice page’s displayed examples. These checks establish algorithm behavior on the tested inputs. The judgments about difficulty are based on prerequisite analysis; they have not been measured with learners. [Checkpoint tests](../../tools/pattern-practice/check-checkpoints.py)
