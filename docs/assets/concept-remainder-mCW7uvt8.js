const e=`Cut as many pieces of length shorter as possible from a longer ribbon. Return the length left over. Both lengths are positive integers and longer is at least shorter.

**Examples**

\`\`\`text
longer = 18
shorter = 12
Output = 6
\`\`\`

\`\`\`text
longer = 15
shorter = 5
Output = 0
\`\`\``,n=[{title:"Find the leftover ribbon",intuition:"Every whole piece removes the same length. Only the leftover portion can change what divides both lengths.",approach:"Take the remainder of the longer length divided by the shorter length.",hints:["How much remains when the last whole piece has been removed?"],code:`function solve(longer, shorter) {
    return longer % shorter;
}`,pythonCode:`def solve(longer, shorter):
    return longer % shorter`,englishPseudocode:{javascript:`FUNCTION find the leftover ribbon
    Fit as many whole short pieces as possible into the longer ribbon
    Return the length left over`,python:`FUNCTION find the leftover ribbon
    Fit as many whole short pieces as possible into the longer ribbon
    Return the length left over`},walkthrough:`From 18 units, remove one piece of 12.
Six units remain, too few for another piece.
Return 6.`,pythonWalkthrough:`From 18 units, remove one piece of 12.
Six units remain, too few for another piece.
Return 6.`,explanation:"No further full short piece fits in the remainder.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`longer = 18
shorter = 12
Output = 6`}],t=[{args:[18,12],want:6},{args:[15,5],want:0},{args:[1,1],want:0}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
