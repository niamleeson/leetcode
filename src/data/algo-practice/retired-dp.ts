export function isRetiredDPTrack(topic: string | null | undefined) {
  return topic === '1-d-dynamic-programming' || topic === '2-d-dynamic-programming';
}

// These warm-ups only appeared in the retired tracks. Bookmarks open the
// LeetCode problem each warm-up originally prepared the learner to solve.
const warmupProblems = new Map<string, number>([
  ['remember-three-preceding-terms', 1137],
  ['pay-before-leaving-a-stair', 746],
  ['list-the-square-valued-coins', 279],
  ['keep-or-split-a-factor', 343],
  ['avoid-a-leftover-one', 343],
  ['update-two-product-extremes', 152],
  ['expand-one-palindrome-center', 647],
  ['compare-the-opening-stone-moves', 1406],
  ['list-the-uphill-neighbors', 329],
  ['locate-the-next-interleaving-letter', 97],
  ['choose-a-source-for-the-next-letter', 97],
  ['assign-a-plus-or-minus-sign', 494],
  ['combine-counts-for-two-signed-paths', 494],
  ['calculate-the-difference-between-two-piles', 1049],
  ['choose-a-reachable-pile-near-half', 1049],
  ['update-the-take-limit', 1140],
  ['score-what-the-opponent-leaves', 1140],
  ['read-the-stones-left-from-each-index', 1140],
  ['match-a-literal-or-dot', 10],
  ['skip-a-starred-token', 10],
  ['choose-how-a-starred-token-matches', 10],
]);

export function replacementDPPath(slug?: string) {
  const course = '/neetcode-algo-practice/dynamic-programming';
  if (!slug) return course;
  const problem = /^leetcode-(\d+)$/.exec(slug)?.[1] ?? warmupProblems.get(slug);
  return problem ? '/problem/' + problem : course + '/' + slug;
}
