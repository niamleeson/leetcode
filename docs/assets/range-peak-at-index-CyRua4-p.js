const e=`Given a row and an interior position i, return true only if its value is strictly greater than both immediate neighbors.

**Examples**

\`\`\`text
row = [2, 5, 3]
i = 1
Output = true
\`\`\`

\`\`\`text
row = [2, 5, 5]
i = 1
Output = false
\`\`\``,t=[{title:"Is one interior slot a peak?",intuition:"Being higher than one neighbor is not enough. A tie on either side also rules out a peak.",hints:["What happens at the first 5 in [2, 5, 5]?"],approach:"Compare the chosen value with the slot one step left and with the slot one step right.",code:`function solve(row, i) {
    return row[i] > row[i - 1] && row[i] > row[i + 1];
}`,pythonCode:`def solve(row, i):
    return row[i] > row[i - 1] and row[i] > row[i + 1]`,englishPseudocode:{javascript:`FUNCTION check one interior position
    Return whether its value strictly exceeds the value on each side`,python:`FUNCTION check one interior position
    Return whether its value strictly exceeds the value on each side`},walkthrough:"For [2, 5, 3] at i = 1, compare 5 with 2 on its left: larger. Compare 5 with 3 on its right: larger. Both are true, so return true.",pythonWalkthrough:"For [2, 5, 3] at i = 1, compare 5 with 2 on its left: larger. Compare 5 with 3 on its right: larger. Both are true, so return true.",explanation:"Only the three local values determine the result. The supplied position is interior, so both reads exist.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`row = [2, 5, 3]
i = 1
Output = true`}],r=[{args:[[2,5,3],1],want:!0},{args:[[2,5,5],1],want:!1},{args:[[7,4,1],1],want:!1}],o={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,o as default,e as descriptionMarkdown,t as solutions};
