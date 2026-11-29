const e=`Two opposing senators have upcoming turns at distinct positions a and b in a cycle of length n. The earlier senator bans the later one. Return the position of the survivor’s next turn.

**Examples**

\`\`\`text
a = 2
b = 4
n = 5
Output = 7
\`\`\`

\`\`\`text
a = 8
b = 6
n = 5
Output = 11
\`\`\``,n=[{title:"Schedule the survivor of one vote",intuition:"Absolute turn numbers let the same queue represent repeated rounds.",approach:"Choose the earlier turn. Move its owner one full cycle ahead and return that turn.",hints:["When the same senator returns, exactly one cycle has passed."],code:`function solve(a, b, n) {
    return Math.min(a, b) + n;
}`,pythonCode:`def solve(a, b, n):
    return min(a, b) + n`,englishPseudocode:{javascript:`FUNCTION Schedule the survivor of one vote
    Choose the earlier turn.
    Move its owner one full cycle ahead and return that turn.`,python:`FUNCTION Schedule the survivor of one vote
    Choose the earlier turn.
    Move its owner one full cycle ahead and return that turn.`},walkthrough:`With turns 2 and 4 in a cycle of length 5, turn 2 acts first.
Its owner returns at 7.`,pythonWalkthrough:`With turns 2 and 4 in a cycle of length 5, turn 2 acts first.
Its owner returns at 7.`,explanation:"Banning the earliest opponent prevents their next vote. The surviving senator goes behind everyone still waiting.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 2
b = 4
n = 5
Output = 7`}],t=[{args:[2,4,5],want:7},{args:[8,6,5],want:11}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
