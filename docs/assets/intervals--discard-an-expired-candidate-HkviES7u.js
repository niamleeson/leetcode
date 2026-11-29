const e=`Candidates are already ordered by length, shortest first. Each is [length, end] and has started by the current integer query. Return the first length that still covers q, or −1.

**Examples**

\`\`\`text
candidates = [[2, 5], [3, 6]]
q = 6
Output = 3
\`\`\`

\`\`\`text
candidates = [[1, 4]]
q = 5
Output = -1
\`\`\``,t=[{title:"Discard an expired candidate",intuition:"Sorted queries let an expired interval stay discarded forever.",approach:"Examine candidates from shortest to longest. Report failure if all have expired.",hints:["A candidate ending exactly at q still covers it."],code:`function solve(candidates, q) {
    for (const [length, end] of candidates) {
        if (end >= q) return length;
    }
    return -1;
}`,pythonCode:`def solve(candidates, q):
    for length, end in candidates:
        if end >= q:
            return length
    return -1`,englishPseudocode:{javascript:`FUNCTION Discard an expired candidate
    Examine candidates from shortest to longest.
        Return the first length whose right edge still reaches the query.
    Report failure if all have expired.`,python:`FUNCTION Discard an expired candidate
    Examine candidates from shortest to longest.
        Return the first length whose right edge still reaches the query.
    Report failure if all have expired.`},walkthrough:`At q = 6, candidate [2, 5] has expired.
[3, 6] still covers 6, so return 3.`,pythonWalkthrough:`At q = 6, candidate [2, 5] has expired.
[3, 6] still covers 6, so return 3.`,explanation:"A min-heap applies the same test only to its shortest member. New candidates are admitted when their starts reach the query.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of candidates."},example:`candidates = [[2, 5], [3, 6]]
q = 6
Output = 3`}],n=[{args:[[[2,5],[3,6]],6],want:3},{args:[[[1,4]],5],want:-1}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
