const e=`Each delivery is [arrival minute, positive ID]. Return the delivery with the smaller arrival minute, breaking ties by the smaller ID.

**Examples**

\`\`\`text
a = [6, 12]
b = [6, 7]
Output = [6, 7]
\`\`\`

\`\`\`text
a = [2, 100]
b = [3, 1]
Output = [2, 100]
\`\`\``,r=[{title:"Choose the earlier delivery label",intuition:"A second sorting key matters only when the first keys are equal.",approach:"Compare arrival times. If they tie, compare IDs.",hints:["When can you ignore both IDs?"],code:`function solve(a, b) {
    if (a[0] < b[0]) return a;
    if (b[0] < a[0]) return b;
    return a[1] <= b[1] ? a : b;
}`,pythonCode:`def solve(a, b):
    if a[0] < b[0]:
        return a
    if b[0] < a[0]:
        return b
    return a if a[1] <= b[1] else b`,englishPseudocode:{javascript:`FUNCTION choose the earlier delivery label
    If one delivery arrives earlier, return it
    When both arrive together, return the one with the smaller ID`,python:`FUNCTION choose the earlier delivery label
    If one delivery arrives earlier, return it
    When both arrive together, return the one with the smaller ID`},walkthrough:`1. Compare [6, 12] with [6, 7].
2. Both arrive in minute 6, so compare IDs.
3. ID 7 is smaller.
4. Return [6, 7].`,pythonWalkthrough:`1. Compare [6, 12] with [6, 7].
2. Both arrive in minute 6, so compare IDs.
3. ID 7 is smaller.
4. Return [6, 7].`,explanation:"This pairwise rule defines the first two keys of a delivery ordering.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = [6, 12]
b = [6, 7]
Output = [6, 7]`}],t=[{args:[[6,12],[6,7]],want:[6,7]},{args:[[2,100],[3,1]],want:[2,100]},{args:[[9,4],[9,4]],want:[9,4]}],n={descriptionMarkdown:e,solutions:r,cases:t};export{t as cases,n as default,e as descriptionMarkdown,r as solutions};
