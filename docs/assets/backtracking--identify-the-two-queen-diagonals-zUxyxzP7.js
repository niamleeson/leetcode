const n=`Given a zero-based row and column, return [row plus column, row minus column]. These numbers name the two diagonals passing through the square.

**Examples**

\`\`\`text
row = 1
col = 3
Output = [4, -2]
\`\`\`

\`\`\`text
row = 2
col = 2
Output = [4, 0]
\`\`\`

\`\`\`text
row = 0
col = 1
Output = [1, -1]
\`\`\``,e=[{title:"Identify the two queen diagonals",intuition:"On one diagonal an increase in row is balanced by a decrease in column. On the other both coordinates change together.",approach:"Assign one label to the upward-sloping diagonal and one to the downward-sloping diagonal by combining the row and column in two ways.",hints:["A negative diagonal label is a valid identifier."],code:`function solve(row, col) {
    return [row + col, row - col];
}`,pythonCode:`def solve(row, col):
    return [row + col, row - col]`,englishPseudocode:{javascript:`FUNCTION identify the two queen diagonals
    Add the coordinates to name the first diagonal
    Subtract the column from the row to name the second
    Return the two identifiers in order`,python:`FUNCTION identify the two queen diagonals
    Add the coordinates to name the first diagonal
    Subtract the column from the row to name the second
    Return the two identifiers in order`},walkthrough:`At square [1, 3], adding the coordinates gives 4.
Subtracting the column from the row gives −2.
Return [4, −2].`,pythonWalkthrough:`At square [1, 3], adding the coordinates gives 4.
Subtracting the column from the row gives −2.
Return [4, −2].`,explanation:"Matching sums identify one diagonal direction; matching differences identify the other. Each can be stored in its own set.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`row = 1
col = 3
Output = [4, -2]`}],t=[{args:[1,3],want:[4,-2]},{args:[2,2],want:[4,0]},{args:[0,1],want:[1,-1]}],o={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,o as default,n as descriptionMarkdown,e as solutions};
