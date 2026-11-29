const e=`The cell immediately below and right of three known origin-based prefix totals contains value. Given the prefix above it, the prefix left of it, and their shared diagonal prefix, return the new prefix total including this cell. Boundary padding supplies zero when needed.

**Examples**

\`\`\`text
value = 4
above = 3
left = 4
diagonal = 1
Output = 10
\`\`\`

\`\`\`text
value = 2
above = 0
left = 1
diagonal = 0
Output = 3
\`\`\`

\`\`\`text
value = 1
above = 0
left = 0
diagonal = 0
Output = 1
\`\`\``,n=[{title:"Fill one padded rectangle prefix cell",intuition:"The two prior rectangles cover everything needed except the new cell and count their intersection twice.",approach:"Combine the two completed prefix neighbors, correct their overlap, and add the current cell.",hints:["Building a prefix adds strips; reading a subrectangle removes strips."],code:`function solve(value, above, left, diagonal) {
    return ((value + above) + left) - diagonal;
}`,pythonCode:`def solve(value, above, left, diagonal):
    return value + above + left - diagonal`,englishPseudocode:{javascript:`FUNCTION build one grid prefix
    Combine the rectangles directly above and to the left
    Remove their shared diagonal rectangle once
    Include the newly reached cell and return the total`,python:`FUNCTION build one grid prefix
    Combine the rectangles directly above and to the left
    Remove their shared diagonal rectangle once
    Include the newly reached cell and return the total`},walkthrough:`1. In [[1,2],[3,4]], the prefix above the final cell totals 3 and the prefix left of it totals 4.
2. Their diagonal overlap is 1, so together they cover 6.
3. Add the new cell 4. Return 10.`,pythonWalkthrough:`1. In [[1,2],[3,4]], the prefix above the final cell totals 3 and the prefix left of it totals 4.
2. Their diagonal overlap is 1, so together they cover 6.
3. Add the new cell 4. Return 10.`,explanation:"A row-major fill works because both neighbors and their shared diagonal are available before the current cell.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`value = 4
above = 3
left = 4
diagonal = 1
Output = 10`}],t=[{args:[4,3,4,1],want:10},{args:[2,0,1,0],want:3},{args:[1,0,0,0],want:1}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
