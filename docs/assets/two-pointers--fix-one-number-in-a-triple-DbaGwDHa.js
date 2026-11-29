const t=`Given a target sum and one fixed number, return the sum needed from the remaining two numbers.

**Examples**

\`\`\`text
target = 0
fixed = -2
Output = 2
\`\`\`

\`\`\`text
target = 8
fixed = 3
Output = 5
\`\`\``,e=[{title:"Fix one number in a triple",intuition:"A triplet with its first value decided is a pair-sum problem on the remaining positions.",approach:"Take the fixed contribution out of the total target.",hints:["If you have already chosen one value, how much is missing?"],code:`function solve(target, fixed) {
    return target - fixed;
}`,pythonCode:`def solve(target, fixed):
    return target - fixed`,englishPseudocode:{javascript:`FUNCTION fix one number in a triple
    Take the fixed contribution out of the total target
    Return the pair target`,python:`FUNCTION fix one number in a triple
    Take the fixed contribution out of the total target
    Return the pair target`},walkthrough:`To make 0, first fix −2.
The remaining pair must contribute 2 because −2 + 2 = 0.
Return 2.`,pythonWalkthrough:`To make 0, first fix −2.
The remaining pair must contribute 2 because −2 + 2 = 0.
Return 2.`,explanation:"Searching only positions after the fixed number prevents reusing that position.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`target = 0
fixed = -2
Output = 2`}],n=[{args:[0,-2],want:2},{args:[8,3],want:5}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
