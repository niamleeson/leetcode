const t=`The saved route counts for a previous row are [1, 1, 1]. Sweep across the next open row in place and produce [1, 2, 3].

Update the supplied nonempty count row in place and return it.

**Examples**

\`\`\`text
counts = [1, 1, 1]
Output = [1, 2, 3]
\`\`\`

\`\`\`text
counts = [1, 2, 3]
Output = [1, 3, 6]
\`\`\``,e=[{title:"Update a single row",intuition:"Before an update the current slot still describes the previous row. The left slot already describes the new row.",approach:"Sweep from the second column to the end, adding each updated left count to the current slot.",hints:["After updating the left slot, which row does it now describe?"],code:`function solve(counts) {
    for (let c = 1; c < counts.length; c++) {
        counts[c] += counts[c - 1];
    }
    return counts;
}`,pythonCode:`def solve(counts):
    for c in range(1, len(counts)):
        counts[c] += counts[c-1]
    return counts`,englishPseudocode:{javascript:`FUNCTION advance the route counts to the next open row in place
    Keep the left border count
    For each column from the second to the last:
        Add the newly updated left count to the count from above
    Return the updated row`,python:`FUNCTION advance the route counts to the next open row in place
    Keep the left border count
    For each column from the second to the last:
        Add the newly updated left count to the count from above
    Return the updated row`},walkthrough:`1. Start with [1,1,1]. Keep the first 1.
2. At column 1 add the 1 from above to 1 from the left. The row is [1,2,1].
3. At column 2 add the old 1 to the updated 2. Return [1,2,3].`,pythonWalkthrough:`1. Start with [1,1,1]. Keep the first 1.
2. At column 1 add the 1 from above to 1 from the left. The row is [1,2,1].
3. At column 2 add the old 1 to the updated 2. Return [1,2,3].`,explanation:"The first slot has no left neighbor. Keeping it intact carries the single-column border from the earlier row.",timeComplexity:"O(C)",spaceComplexity:"O(1)",variables:{C:"Number of columns."},example:`counts = [1, 1, 1]
Output = [1, 2, 3]`}],n=[{args:[[1,1,1]],want:[1,2,3]},{args:[[1,2,3]],want:[1,3,6]}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
