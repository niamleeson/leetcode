const e=`A covering window holds have copies of its outgoing letter. The target needs need copies, possibly zero. Assume have is positive and already at least need. Return whether removing that copy breaks coverage.

**Examples**

\`\`\`text
have = 2
need = 2
Output = true
\`\`\`

\`\`\`text
have = 3
need = 2
Output = false
\`\`\`

\`\`\`text
have = 1
need = 0
Output = false
\`\`\``,n=[{title:"Know when a left removal loses coverage",intuition:"A redundant copy may leave a covering window safely. Its final required copy cannot.",approach:"Remove one occurrence in thought.",hints:["Can an unrequested letter ever prevent shrinking?"],code:`function solve(have, need) {
    return have - 1 < need;
}`,pythonCode:`def solve(have, need):
    return have - 1 < need`,englishPseudocode:{javascript:`FUNCTION know when a left removal loses coverage
    Remove one occurrence in thought
    Return whether the remaining count falls below what the target requires`,python:`FUNCTION know when a left removal loses coverage
    Remove one occurrence in thought
    Return whether the remaining count falls below what the target requires`},walkthrough:`The window has 2 copies of B and needs both.
Dropping the left B leaves 1, below the requirement of 2.
Return true.`,pythonWalkthrough:`The window has 2 copies of B and needs both.
Dropping the left B leaves 1, below the requirement of 2.
Return true.`,explanation:"Expanding finds coverage and shrinking removes surplus. The final covering window before a threshold breaks is the shortest for that right edge.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`have = 2
need = 2
Output = true`}],t=[{args:[2,2],want:!0},{args:[3,2],want:!1},{args:[1,0],want:!1}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
