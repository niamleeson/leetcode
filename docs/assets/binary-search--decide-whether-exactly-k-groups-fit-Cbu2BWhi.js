const e=`The fewest nonempty contiguous groups permitted by a cap is minimum. There are n nonnegative weights and 1 ≤ k ≤ n. Return whether exactly k groups can fit under the same cap. Every single weight fits.

**Examples**

\`\`\`text
minimum = 2
k = 3
Output = true
\`\`\`

\`\`\`text
minimum = 3
k = 2
Output = false
\`\`\``,t=[{title:"Decide whether exactly k groups fit",intuition:"A valid partition can gain groups by splitting; it cannot have fewer groups than its minimum.",approach:"Compare the greedy lower bound on group count with the requested count.",hints:["Which side of the comparison cannot be rescued by another split?"],code:`function solve(minimum, k) {
    return minimum <= k;
}`,pythonCode:`def solve(minimum, k):
    return minimum <= k`,englishPseudocode:{javascript:`FUNCTION decide whether exactly k groups fit
    If the minimum exceeds the requested count, report failure
    Otherwise enough packages exist to split groups up to the requested count
    Return success`,python:`FUNCTION decide whether exactly k groups fit
    If the minimum exceeds the requested count, report failure
    Otherwise enough packages exist to split groups up to the requested count
    Return success`},walkthrough:`1. The cap requires at least 2 groups and the request is 3.
2. Split one existing group for one additional group. Every piece still fits.
3. Return true.`,pythonWalkthrough:`1. The cap requires at least 2 groups and the request is 3.
2. Split one existing group for one additional group. Every piece still fits.
3. Return true.`,explanation:"This is the predicate used while binary-searching the maximum group sum.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`minimum = 2
k = 3
Output = true`}],n=[{args:[2,3],want:!0},{args:[3,2],want:!1},{args:[3,3],want:!0}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
