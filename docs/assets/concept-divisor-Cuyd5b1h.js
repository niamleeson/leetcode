const e=`Given a positive number of tiles n and a positive candidate row length d, return whether the tiles can be arranged in full rows of that length.

**Examples**

\`\`\`text
n = 12
d = 3
Output = true
\`\`\`

\`\`\`text
n = 12
d = 5
Output = false
\`\`\``,t=[{title:"Can a candidate divide the whole row?",intuition:"A leftover tile rules out the candidate row length.",approach:"Find the remainder when the tiles are divided into rows of the proposed length.",hints:["Which remainder means all the rows are full?"],code:`function solve(n, d) {
    return n % d === 0;
}`,pythonCode:`def solve(n, d):
    return n % d == 0`,englishPseudocode:{javascript:`FUNCTION can a candidate divide the whole row?
    Fit complete rows of the candidate length
    Return whether there are no leftover tiles`,python:`FUNCTION can a candidate divide the whole row?
    Fit complete rows of the candidate length
    Return whether there are no leftover tiles`},walkthrough:`For 12 tiles and row length 3, four rows use all 12 tiles.
Nothing remains. Return true.`,pythonWalkthrough:`For 12 tiles and row length 3, four rows use all 12 tiles.
Nothing remains. Return true.`,explanation:"A remainder of zero means the final row is just as long as all the others.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`n = 12
d = 3
Output = true`}],n=[{args:[12,3],want:!0},{args:[12,5],want:!1},{args:[1,2],want:!1}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
