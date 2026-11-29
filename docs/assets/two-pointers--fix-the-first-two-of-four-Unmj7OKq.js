const t=`Given a target and two values fixed at distinct positions, return the remaining pair target for a four-number search.

**Examples**

\`\`\`text
target = 2
first = -3
second = 1
Output = 4
\`\`\`

\`\`\`text
target = 0
first = 2
second = 2
Output = -4
\`\`\``,e=[{title:"Fix the first two of four",intuition:"After two fixed choices, four-sum reduces to the same two-pointer search used for three-sum after one fixed choice.",approach:"Remove the first fixed contribution. Return the target for the last pair.",hints:["How many values are still unknown?"],code:`function solve(target, first, second) {
    return target - first - second;
}`,pythonCode:`def solve(target, first, second):
    return target - first - second`,englishPseudocode:{javascript:`FUNCTION fix the first two of four
    Remove the first fixed contribution
    Remove the second fixed contribution
    Return the target for the last pair`,python:`FUNCTION fix the first two of four
    Remove the first fixed contribution
    Remove the second fixed contribution
    Return the target for the last pair`},walkthrough:`The four numbers must total 2.
Fix −3 and then 1. Together they contribute −2.
The final pair needs 4. Return 4.`,pythonWalkthrough:`The four numbers must total 2.
Fix −3 and then 1. Together they contribute −2.
The final pair needs 4. Return 4.`,explanation:"Requiring both remaining positions to follow the fixed positions counts each index combination in a single order.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`target = 2
first = -3
second = 1
Output = 4`}],n=[{args:[2,-3,1],want:4},{args:[0,2,2],want:-4}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
