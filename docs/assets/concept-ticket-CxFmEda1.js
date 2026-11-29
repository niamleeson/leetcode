const e=`A fair draw is already supplied as an integer from 0 through size minus 1. There are size equally likely tickets. Return whether the first ticket wins. The problem consumes the draw rather than generating randomness.

**Examples**

\`\`\`text
draw = 2
size = 4
Output = false
\`\`\`

\`\`\`text
draw = 0
size = 1
Output = true
\`\`\``,t=[{title:"Choose a ticket from an even draw",intuition:"Exactly one of the equally likely outcomes belongs to the first ticket.",approach:"Associate the first ticket with draw zero and compare the supplied draw with that outcome.",hints:["How many draw values should count as a win?"],code:`function solve(draw, size) {
    return draw === 0;
}`,pythonCode:`def solve(draw, size):
    return draw == 0`,englishPseudocode:{javascript:`FUNCTION choose a ticket from an even draw
    Give the first ticket one winning outcome
    Return whether the draw selected that outcome`,python:`FUNCTION choose a ticket from an even draw
    Give the first ticket one winning outcome
    Return whether the draw selected that outcome`},walkthrough:`With four tickets, the outcomes are 0, 1, 2 and 3.
Only 0 belongs to the first ticket. For a draw of 2, return false.`,pythonWalkthrough:`With four tickets, the outcomes are 0, 1, 2 and 3.
Only 0 belongs to the first ticket. For a draw of 2, return false.`,explanation:"Exactly one out of the equally likely draws selects this ticket, even in the single-ticket case.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`draw = 2
size = 4
Output = false`}],n=[{args:[2,4],want:!1},{args:[0,1],want:!0},{args:[0,4],want:!0}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
