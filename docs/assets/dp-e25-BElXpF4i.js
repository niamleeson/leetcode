const t=`A fair coin determines whether a trip costs 2 or 6 moves. Return its expected cost.

**Examples**

\`\`\`text
first = 2
second = 6
Output = 4
\`\`\`

\`\`\`text
first = 3
second = 3
Output = 3
\`\`\``,e=[{title:"Average two possible costs",intuition:"For two equally likely outcomes each cost contributes half of its value to the expected cost.",approach:"Add the two costs and divide by two for equally likely outcomes.",hints:["How many times would each branch occur on average over many fair trials?"],code:`function solve(first, second) {
    return (first + second) / 2;
}`,pythonCode:`def solve(first, second):
    return (first + second) / 2`,englishPseudocode:{javascript:`FUNCTION average two equally likely trip costs
    Give each possible cost half the weight
    Return their combined contribution`,python:`FUNCTION average two equally likely trip costs
    Give each possible cost half the weight
    Return their combined contribution`},walkthrough:`Cost 2 contributes 1.
Cost 6 contributes 3.
The expected cost is 4.`,pythonWalkthrough:`Cost 2 contributes 1.
Cost 6 contributes 3.
The expected cost is 4.`,explanation:"The answer is an average over trips. An individual trip can still have either of the two original costs.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first = 2
second = 6
Output = 4`}],o=[{args:[2,6],want:4},{args:[3,3],want:3}],n={descriptionMarkdown:t,solutions:e,cases:o};export{o as cases,n as default,t as descriptionMarkdown,e as solutions};
