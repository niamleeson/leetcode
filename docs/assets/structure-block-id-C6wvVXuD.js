const o=`Readings are numbered from zero and packed into blocks of equal positive width. Return the zero-based block number for a nonnegative position.

**Examples**

\`\`\`text
position = 7
width = 3
Output = 2
\`\`\`

\`\`\`text
position = 3
width = 3
Output = 1
\`\`\``,t=[{title:"Locate the block that owns one reading",intuition:"Passing each full block advances the block number once.",hints:["Which positions belong to block two if every block has three positions?"],approach:"Count how many whole blocks precede the position.",explanation:"Every index in one group has the same quotient after division by the width.",code:`function solve(position, width) {
    return Math.floor(position / width);
}`,pythonCode:`def solve(position, width):
    return position // width`,englishPseudocode:{javascript:`FUNCTION locate the block that owns one reading
    Return the number of complete blocks before the supplied position.`,python:`FUNCTION locate the block that owns one reading
    Return the number of complete blocks before the supplied position.`},walkthrough:`Width is 3.
Positions 0–2 occupy block 0 and 3–5 occupy block 1.
Position 7 is in the next group, so return 2.`,pythonWalkthrough:`Width is 3.
Positions 0–2 occupy block 0 and 3–5 occupy block 1.
Position 7 is in the next group, so return 2.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`position = 7
width = 3
Output = 2`}],n=[{args:[7,3],want:2},{args:[3,3],want:1},{args:[0,5],want:0}],e={descriptionMarkdown:o,solutions:t,cases:n};export{n as cases,e as default,o as descriptionMarkdown,t as solutions};
