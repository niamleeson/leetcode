const e=`Keys is a sorted list of distinct nonnegative keys in an ordered set. Return the smallest key at least as large as target, or -1 when none is large enough. The list may be empty.

**Examples**

\`\`\`text
keys = [2, 6, 9]
target = 5
Output = 6
\`\`\`

\`\`\`text
keys = [2, 6, 9]
target = 10
Output = -1
\`\`\``,t=[{title:"Find the first available key at or above a request",intuition:"The first passing key is the left boundary between keys that are too small and keys that could be used.",hints:["After a passing comparison, which side could contain a smaller passing key?"],approach:"Keep a half-open range of possible boundary positions, including one past the final key as a possible result.",explanation:"A balanced ordered set implements this same lower-bound query while also supporting insertions.",code:`function solve(keys, target) {
    let lo = 0;
    let hi = keys.length;
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (keys[mid] < target) lo = mid + 1;
        else hi = mid;
    }
    return lo === keys.length ? -1 : keys[lo];
}`,pythonCode:`def solve(keys, target):
    lo, hi = 0, len(keys)
    while lo < hi:
        mid = (lo + hi) // 2
        if keys[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return -1 if lo == len(keys) else keys[lo]`,englishPseudocode:{javascript:`FUNCTION find the first available key at or above a request
    Allow the answer to be any key position or just beyond the last.
    While the boundary is uncertain:
        Inspect the middle key.
        If it falls below the request, discard it and all earlier keys.
        Otherwise keep it as the latest possible answer.
    If the boundary is past the end, report no key.
    Otherwise return the key at the boundary.`,python:`FUNCTION find the first available key at or above a request
    Allow the answer to be any key position or just beyond the last.
    While the boundary is uncertain:
        Inspect the middle key.
        If it falls below the request, discard it and all earlier keys.
        Otherwise keep it as the latest possible answer.
    If the boundary is past the end, report no key.
    Otherwise return the key at the boundary.`},walkthrough:`The possible boundary is 0 through 3.
Key 6 at index 1 qualifies, so the boundary is at most 1.
Key 2 at index 0 is too small. The boundary is 1.
Return 6.`,pythonWalkthrough:`The possible boundary is 0 through 3.
Key 6 at index 1 qualifies, so the boundary is at most 1.
Key 2 at index 0 is too small. The boundary is 1.
Return 6.`,timeComplexity:"O(log (N + 1))",spaceComplexity:"O(1)",variables:{N:"Number of keys."},example:`keys = [2, 6, 9]
target = 5
Output = 6`}],n=[{args:[[2,6,9],5],want:6},{args:[[2,6,9],10],want:-1},{args:[[],1],want:-1},{args:[[0,2],0],want:0}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
