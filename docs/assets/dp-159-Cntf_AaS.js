const e=`On prices [5, 2], allow skipping both days. Return the best profit when at most one trade is allowed.

buy and sell are the prices on the first and second day. You start empty.

**Examples**

\`\`\`text
buy = 5
sell = 2
Output = 0
\`\`\`

\`\`\`text
buy = 2
sell = 5
Output = 3
\`\`\``,t=[{title:"Choose whether to trade",intuition:"Skipping both days earns zero, so taking a losing trade is unnecessary.",approach:"Compare the completed trade with keeping your cash.",hints:["What does it cost to stay out of the market?"],code:`function solve(buy, sell) {
    return Math.max(0, sell - buy);
}`,pythonCode:`def solve(buy, sell):
    return max(0, sell - buy)`,englishPseudocode:{javascript:`FUNCTION choose whether to trade
    Compare the profit from the trade with earning zero by skipping it
    Return the larger profit`,python:`FUNCTION choose whether to trade
    Compare the profit from the trade with earning zero by skipping it
    Return the larger profit`},walkthrough:`A buy at 5 and a sale at 2 lose 3.
Skipping earns 0.
Return 0.`,pythonWalkthrough:`A buy at 5 and a sale at 2 lose 3.
Skipping earns 0.
Return 0.`,explanation:"Doing nothing provides a valid zero-profit outcome when both trading days would lose money.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`buy = 5
sell = 2
Output = 0`}],n=[{args:[5,2],want:0},{args:[2,5],want:3}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
