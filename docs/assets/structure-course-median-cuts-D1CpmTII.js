const e=`Two integer lists are sorted from smallest to largest; at least one is nonempty. Return their combined median using two cuts. Average the middle pair when the combined length is even.

**Examples**

\`\`\`text
a = [1, 2]
b = [3, 4]
Output = 2.5
\`\`\`

\`\`\`text
a = []
b = [4]
Output = 4.0
\`\`\``,t=[{title:"Find the median by locating two compatible cuts",intuition:"Fixing the number of values on the left makes the second cut follow from the first. Sorted order need only be checked at the two boundaries.",hints:["If the largest left value from a exceeds the first right value from b, which cut must move?"],approach:"Binary-search the cut in the shorter list, then read the median at the first ordered partition.",explanation:"Every combined left value is below or equal to every right value precisely when both cross-boundary tests pass.",code:`function solve(a, b) {
    if (a.length > b.length) return solve(b, a);
    const half = Math.floor((a.length + b.length + 1) / 2);
    let lo = 0, hi = a.length;
    while (lo <= hi) {
        const i = Math.floor((lo + hi) / 2), j = half - i;
        const aLeft = i === 0 ? -Infinity : a[i - 1];
        const aRight = i === a.length ? Infinity : a[i];
        const bLeft = j === 0 ? -Infinity : b[j - 1];
        const bRight = j === b.length ? Infinity : b[j];
        if (aLeft > bRight) hi = i - 1;
        else if (bLeft > aRight) lo = i + 1;
        else {
            const middle = Math.max(aLeft, bLeft);
            if ((a.length + b.length) % 2) return middle;
            return (middle + Math.min(aRight, bRight)) / 2;
        }
    }
}`,pythonCode:`def solve(a, b):
    if len(a) > len(b):
        return solve(b, a)
    half = (len(a) + len(b) + 1) // 2
    lo, hi = 0, len(a)
    while lo <= hi:
        i = (lo + hi) // 2
        j = half - i
        a_left = a[i-1] if i else float("-inf")
        a_right = a[i] if i < len(a) else float("inf")
        b_left = b[j-1] if j else float("-inf")
        b_right = b[j] if j < len(b) else float("inf")
        if a_left > b_right:
            hi = i - 1
        elif b_left > a_right:
            lo = i + 1
        else:
            middle = max(a_left, b_left)
            if (len(a) + len(b)) % 2:
                return middle
            return (middle + min(a_right, b_right)) / 2`,englishPseudocode:{javascript:`FUNCTION find the median by locating two compatible cuts
    Search possible cuts in the shorter list
    For each trial, choose the other cut so the left side has the required size
        Read the values touching both cuts, treating absent boundaries as open ends
        If the first left boundary is too large, move its cut left
        If the second left boundary is too large, move the first cut right
        Otherwise return the middle left value, averaging with the middle right value when needed`,python:`FUNCTION find the median by locating two compatible cuts
    Search possible cuts in the shorter list
    For each trial, choose the other cut so the left side has the required size
        Read the values touching both cuts, treating absent boundaries as open ends
        If the first left boundary is too large, move its cut left
        If the second left boundary is too large, move the first cut right
        Otherwise return the middle left value, averaging with the middle right value when needed`},walkthrough:"For a=[1,2] and b=[3,4], the left group needs two values. Trial cuts 1 and 1 put 3 left of 2, so advance a’s cut. Cuts 2 and 0 give left [1,2], right [3,4]. Average 2 and 3 to return 2.5.",pythonWalkthrough:"For a=[1,2] and b=[3,4], the left group needs two values. Trial cuts 1 and 1 put 3 left of 2, so advance a’s cut. Cuts 2 and 0 give left [1,2], right [3,4]. Average 2 and 3 to return 2.5.",timeComplexity:"O(log(S + 2))",spaceComplexity:"O(1)",variables:{S:"length of the shorter list"},example:`a = [1, 2]
b = [3, 4]
Output = 2.5`}],n=[{args:[[1,2],[3,4]],want:2.5},{args:[[],[4]],want:4}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
