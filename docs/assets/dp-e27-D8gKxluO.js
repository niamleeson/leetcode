const e=`At the final square, a fair flip either finishes the game or leaves you on the square. Write the equation for the expected number of flips and solve it.

Each attempt succeeds independently with probability greater than zero and at most one.

**Examples**

\`\`\`text
success = 0.5
Output = 2
\`\`\`

\`\`\`text
success = 0.25
Output = 4
\`\`\``,t=[{title:"Pay for a retry",intuition:"A failed flip puts you back at the same square. If its expectation is E, one attempt costs one flip and failure adds E again.",approach:"Solve the equation for one attempt plus the remaining cost if that attempt fails.",hints:["If an attempt fails, how many flips have already been spent?"],code:`function solve(success) {
    return 1 / success;
}`,pythonCode:`def solve(success):
    return 1 / success`,englishPseudocode:{javascript:`FUNCTION price repeated attempts at one square
    Separate the first attempt from all possible retries
    Solve the retry equation by dividing one attempt by its success probability
    Return the expected number of attempts`,python:`FUNCTION price repeated attempts at one square
    Separate the first attempt from all possible retries
    Solve the retry equation by dividing one attempt by its success probability
    Return the expected number of attempts`},walkthrough:`For p = 0.5, E = 1 + 0.5 × E.
Subtract half of E from both sides.
Half of E is 1, so E is 2.`,pythonWalkthrough:`For p = 0.5, E = 1 + 0.5 × E.
Subtract half of E from both sides.
Half of E is 1, so E is 2.`,explanation:"One flip is always paid. The entire remaining expectation returns only on failure.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`success = 0.5
Output = 2`}],s=[{args:[.5],want:2},{args:[.25],want:4}],a={descriptionMarkdown:e,solutions:t,cases:s};export{s as cases,a as default,e as descriptionMarkdown,t as solutions};
