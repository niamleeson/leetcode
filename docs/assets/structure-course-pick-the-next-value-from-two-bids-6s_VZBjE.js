const e=`The smaller bid has higher priority. Return the amount to serve first.

**Examples**

\`\`\`text
a = 6
b = 2
Output = 2
\`\`\`

\`\`\`text
a = 4
b = 4
Output = 4
\`\`\``,t=[{title:"Pick the next value from two bids",intuition:"A min-priority queue makes the smallest pending value its next answer.",approach:"Compare the two bids and return the smaller amount.",hints:["Compare the two available bids."],code:`function solve(a, b) {
    return Math.min(a, b);
}`,pythonCode:`def solve(a, b):
    return min(a, b)`,englishPseudocode:{javascript:`FUNCTION pick the next value from two bids
    Compare the two available bids.
    Return the smaller amount.`,python:`FUNCTION pick the next value from two bids
    Compare the two available bids.
    Return the smaller amount.`},walkthrough:`1. The pending bids are 6 and 2.
2. The second bid is smaller. Return 2.`,pythonWalkthrough:`1. The pending bids are 6 and 2.
2. The second bid is smaller. Return 2.`,explanation:"A tie changes no amount in the result.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 6
b = 2
Output = 2`}],n=[{args:[6,2],want:2},{args:[4,4],want:4}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
