const t=`A column stores readings. You know the total through the row above a selected strip, and the total through its final row. Return the sum inside the strip. The two prefixes start at the top of the same column.

**Examples**

\`\`\`text
above = 4
through = 11
Output = 7
\`\`\`

\`\`\`text
above = 0
through = 3
Output = 3
\`\`\``,e=[{title:"Subtract two prefix totals in one column",intuition:"The longer prefix consists of the unwanted rows above the strip followed by the strip itself.",approach:"Remove the prefix above the strip from the prefix through its bottom. Return the sum left inside the strip.",hints:["Which readings are included in both totals?"],code:`function solve(above, through) {
    return through - above;
}`,pythonCode:`def solve(above, through):
    return through - above`,englishPseudocode:{javascript:`FUNCTION Subtract two prefix totals in one column with above, through
    Remove the prefix above the strip from the prefix through its bottom.
    Return the sum left inside the strip.`,python:`FUNCTION Subtract two prefix totals in one column with above, through
    Remove the prefix above the strip from the prefix through its bottom.
    Return the sum left inside the strip.`},walkthrough:`1. The lower boundary includes a total of 11.
2. The top portion contributes 4 and lies outside the strip.
3. Remove 4, leaving 7.`,pythonWalkthrough:`1. The lower boundary includes a total of 11.
2. The top portion contributes 4 and lies outside the strip.
3. Remove 4, leaving 7.`,explanation:"The same cancellation works for every column in a rectangular grid.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`above = 4
through = 11
Output = 7`}],o=[{args:[4,11],want:7},{args:[0,3],want:3},{args:[5,2],want:-3}],n={descriptionMarkdown:t,solutions:e,cases:o};export{o as cases,n as default,t as descriptionMarkdown,e as solutions};
