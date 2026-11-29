const e=`A kiosk trades rate empty bottles for one full bottle, which you immediately drink. Given the empty-bottle count before the exchange, return the new empty count. If you cannot trade, keep the count. The rate is at least two.

**Examples**

\`\`\`text
empty = 5
rate = 3
Output = 3
\`\`\`

\`\`\`text
empty = 2
rate = 3
Output = 2
\`\`\``,t=[{title:"Make one bottle exchange",intuition:"One exchange consumes several empties and returns one new empty bottle after drinking.",approach:"If there are too few empties, return the current count. Otherwise spend the required empties and keep the newly emptied bottle. Return the updated count.",hints:["Both sides of the trade affect the next count."],code:`function solve(empty, rate) {
    if (empty < rate) return empty;
    return empty - rate + 1;
}`,pythonCode:`def solve(empty, rate):
    if empty < rate:
        return empty
    return empty - rate + 1`,englishPseudocode:{javascript:`FUNCTION Make one bottle exchange with empty, rate
    If there are too few empties, return the current count.
    Otherwise spend the required empties and keep the newly emptied bottle.
    Return the updated count.`,python:`FUNCTION Make one bottle exchange with empty, rate
    If there are too few empties, return the current count.
    Otherwise spend the required empties and keep the newly emptied bottle.
    Return the updated count.`},walkthrough:`1. Five empties can pay the price of three.
2. Two empties remain. Drinking the new bottle adds one empty. Return 3.`,pythonWalkthrough:`1. Five empties can pay the price of three.
2. Two empties remain. Drinking the new bottle adds one empty. Return 3.`,explanation:"A successful exchange shrinks the stock by exactly one less than the rate.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`empty = 5
rate = 3
Output = 3`}],n=[{args:[5,3],want:3},{args:[2,3],want:2},{args:[3,3],want:1}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
