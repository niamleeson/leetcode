const t=`Given one input letter and a single pattern token (a lowercase letter or a dot), decide whether the token matches that letter.

**Examples**

\`\`\`text
letter = "b"
token = "."
Output = true
\`\`\`

\`\`\`text
letter = "b"
token = "a"
Output = false
\`\`\``,e=[{title:"Match a literal or dot",intuition:"A dot offers a match for any one character.",approach:"If the token is a dot, accept any letter. Otherwise require the same letter.",hints:["A dot consumes exactly one input character."],code:`function solve(letter, token) {
    return token === "." || token === letter;
}`,pythonCode:`def solve(letter, token):
    return token == "." or token == letter`,englishPseudocode:{javascript:`FUNCTION Match a literal or dot
    If the token is a dot, accept any letter.
    Otherwise require the same letter.`,python:`FUNCTION Match a literal or dot
    If the token is a dot, accept any letter.
    Otherwise require the same letter.`},walkthrough:`The letter b matches the token dot.
The literal a would require the letter a.`,pythonWalkthrough:`The letter b matches the token dot.
The literal a would require the letter a.`,explanation:"This test answers whether a consuming transition is legal; the rest of the pattern must still match.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`letter = "b"
token = "."
Output = true`}],n=[{args:["b","."],want:!0},{args:["b","a"],want:!1}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
