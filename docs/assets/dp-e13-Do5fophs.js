const e=`For four people, compute the remainder scores yourself. Always place the first unassigned person in the next group so each partition is counted once.

Supply a symmetric pair-score matrix for up to 14 people. Singletons score zero.

**Examples**

\`\`\`text
scores = [[0, 4], [4, 0]]
Output = 4
\`\`\`

\`\`\`text
scores = [[0, -1, 3], [-1, 0, -2], [3, -2, 0]]
Output = 3
\`\`\`

\`\`\`text
scores = [[0, 4, -2, -2], [4, 0, -2, -2], [-2, -2, 0, 6], [-2, -2, 6, 0]]
Output = 10
\`\`\``,s=[{title:"Partition the whole set",intuition:"Anchor the first waiting person in the next group. Once a group is chosen, the remaining people form a smaller independent problem.",approach:"Precompute group scores, then optimize each waiting set over subgroups containing its anchor.",hints:["Which group must contain the first person who still needs assigning?"],code:`function solve(scores) {
    let n = scores.length;
    let size = 1 << n;
    let value = Array(size).fill(0);
    for (let mask = 1; mask < size; mask++) {
        for (let i = 0; i < n; i++) {
            if (mask & (1 << i)) {
                for (let j = i + 1; j < n; j++) {
                    if (mask & (1 << j)) {
                        value[mask] += scores[i][j];
                    }
                }
            }
        }
    }
    let best = Array(size).fill(0);
    for (let mask = 1; mask < size; mask++) {
        let first = mask & -mask;
        let group = mask;
        while (group) {
            if (group & first) {
                let rest = mask ^ group;
                best[mask] = Math.max(best[mask], value[group] + best[rest]);
            }
            group = (group - 1) & mask;
        }
    }
    return best[size - 1];
}`,pythonCode:`def solve(scores):
    n = len(scores)
    size = 1 << n
    value = [0] * size
    for mask in range(1, size):
        for i in range(n):
            if mask & (1 << i):
                for j in range(i + 1, n):
                    if mask & (1 << j):
                        value[mask] += scores[i][j]
    best = [0] * size
    for mask in range(1, size):
        first = mask & -mask
        group = mask
        while group:
            if group & first:
                rest = mask ^ group
                best[mask] = max(best[mask], value[group] + best[rest])
            group = (group - 1) & mask
    return best[size - 1]`,englishPseudocode:{javascript:`FUNCTION maximize the score of a partition
    For every possible group, sum the scores of its distinct pairs
    Process waiting sets from small masks to large masks
        Choose the first waiting person as an anchor
        Enumerate subgroups and keep those containing the anchor
        Add the subgroup score to the best remaining score
        Keep the highest total for this waiting set
    Return the total for everyone`,python:`FUNCTION maximize the score of a partition
    For every possible group, sum the scores of its distinct pairs
    Process waiting sets from small masks to large masks
        Choose the first waiting person as an anchor
        Enumerate subgroups and keep those containing the anchor
        Add the subgroup score to the best remaining score
        Keep the highest total for this waiting set
    Return the total for everyone`},walkthrough:`With two people, each singleton group scores zero.
Waiting set {A,B}: choosing {A} leaves B, total 0.
Choosing {A,B} gains 4 and leaves nobody.
Return 4.`,pythonWalkthrough:`With two people, each singleton group scores zero.
Waiting set {A,B}: choosing {A} leaves B, total 0.
Choosing {A,B} gains 4 and leaves nobody.
Return 4.`,explanation:"Removing a nonempty group makes a smaller mask. All its best scores are ready by the time the larger mask needs them.",timeComplexity:"O(N² × 2^N + 3^N)",spaceComplexity:"O(2^N)",variables:{N:"Number of people, at most 14."},example:`scores = [[0, 4], [4, 0]]
Output = 4`}],n=[{args:[[[0,4],[4,0]]],want:4},{args:[[[0,-1,3],[-1,0,-2],[3,-2,0]]],want:3},{args:[[[0,4,-2,-2],[4,0,-2,-2],[-2,-2,0,6],[-2,-2,6,0]]],want:10}],t={descriptionMarkdown:e,solutions:s,cases:n};export{n as cases,t as default,e as descriptionMarkdown,s as solutions};
