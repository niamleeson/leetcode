const e=`One balloon worth three remains between fixed neighbors worth two and four. Return the twenty-four coins from bursting it.

**Examples**

\`\`\`text
left = 2
balloon = 3
right = 4
Output = 24
\`\`\`

\`\`\`text
left = 1
balloon = 5
right = 1
Output = 5
\`\`\``,t=[{title:"Price one last balloon",intuition:"At the instant of the burst, the balloon earns its value times the values of its two surviving neighbors.",approach:"Multiply the two specified neighbor values by the value of the remaining balloon.",hints:["Which neighbors are actually present at this burst?"],code:`function solve(left, balloon, right) {
    return (left * balloon) * right;
}`,pythonCode:`def solve(left, balloon, right):
    return left * balloon * right`,englishPseudocode:{javascript:`FUNCTION price one last balloon
    Use the values of the balloon and the two fixed outside neighbors
    Multiply the three values and return the coins earned`,python:`FUNCTION price one last balloon
    Use the values of the balloon and the two fixed outside neighbors
    Multiply the three values and return the coins earned`},walkthrough:`1. The outside values are 2 and 4, and the remaining balloon is 3.
2. Its burst pays 2 times 3 times 4.
3. Return 24 coins.`,pythonWalkthrough:`1. The outside values are 2 and 4, and the remaining balloon is 3.
2. Its burst pays 2 times 3 times 4.
3. Return 24 coins.`,explanation:"The neighbor values must come from balloons that are still present when this burst occurs.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = 2
balloon = 3
right = 4
Output = 24`}],n=[{args:[2,3,4],want:24},{args:[1,5,1],want:5}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
