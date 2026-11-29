const e=`For a point q and a list of inclusive integer intervals, return the fewest integer points in an interval covering q, or −1 if none cover it.

**Examples**

\`\`\`text
intervals = [[1, 5], [4, 4], [6, 8]]
q = 4
Output = 1
\`\`\`

\`\`\`text
intervals = [[4, 5]]
q = 3
Output = -1
\`\`\``,n=[{title:"Choose the shortest covering interval",intuition:"Rank only intervals whose endpoints enclose the query.",approach:"Begin with no candidate. Return the best length, or report that none covered the point.",hints:["A single-point interval has length one."],code:`function solve(intervals, q) {
    let best = Infinity;
    for (const [start, end] of intervals) {
        if (start <= q && q <= end) best = Math.min(best, end - start + 1);
    }
    return best === Infinity ? -1 : best;
}`,pythonCode:`def solve(intervals, q):
    best = float("inf")
    for start, end in intervals:
        if start <= q <= end:
            best = min(best, end - start + 1)
    return -1 if best == float("inf") else best`,englishPseudocode:{javascript:`FUNCTION Choose the shortest covering interval
    Begin with no candidate.
    For each interval containing the point, keep the smallest inclusive length.
    Return the best length, or report that none covered the point.`,python:`FUNCTION Choose the shortest covering interval
    Begin with no candidate.
    For each interval containing the point, keep the smallest inclusive length.
    Return the best length, or report that none covered the point.`},walkthrough:`At 4, [1, 5] covers five integers.
[4, 4] covers only one.
[6, 8] misses. The answer is one.`,pythonWalkthrough:`At 4, [1, 5] covers five integers.
[4, 4] covers only one.
[6, 8] misses. The answer is one.`,explanation:"For many queries, a priority queue can return the shortest surviving candidate without rescanning every interval.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of intervals."},example:`intervals = [[1, 5], [4, 4], [6, 8]]
q = 4
Output = 1`}],t=[{args:[[[1,5],[4,4],[6,8]],4],want:1},{args:[[[4,5]],3],want:-1}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
