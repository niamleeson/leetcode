const e=`A new stock price has span one so far. The immediately preceding block has a highest price and a span. Return the new span if the current price can cover that whole block; otherwise return one.

**Examples**

\`\`\`text
price = 70
block_high = 65
block_span = 3
Output = 4
\`\`\`

\`\`\`text
price = 60
block_high = 65
block_span = 3
Output = 1
\`\`\`

\`\`\`text
price = 65
block_high = 65
block_span = 3
Output = 4
\`\`\``,n=[{title:"Extend a price span by one block",intuition:"A block summarized by its highest price can be included all at once when today is at least that high.",approach:"Compare today with the highest price in the preceding block. Otherwise count today alone.",hints:["Does an equal price belong inside a stock span?"],code:`function solve(price, blockHigh, blockSpan) {
    if (price >= blockHigh) {
        return 1 + blockSpan;
    }
    return 1;
}`,pythonCode:`def solve(price, block_high, block_span):
    if price >= block_high:
        return 1 + block_span
    return 1`,englishPseudocode:{javascript:`FUNCTION extend a price span by one block
    Compare today with the highest price in the preceding block
    If the block fits, count every day in it alongside today
    Otherwise count today alone`,python:`FUNCTION extend a price span by one block
    Compare today with the highest price in the preceding block
    If the block fits, count every day in it alongside today
    Otherwise count today alone`},walkthrough:`Today costs 70. The previous block spans 3 days and peaks at 65.
All three days fit, so count those days plus today.
Return 4.`,pythonWalkthrough:`Today costs 70. The previous block spans 3 days and peaks at 65.
All three days fit, so count those days plus today.
Return 4.`,explanation:"A full scan repeatedly absorbs adjacent qualifying blocks. Each block’s stored span accounts for all the days hidden inside it.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`price = 70
block_high = 65
block_span = 3
Output = 4`}],t=[{args:[70,65,3],want:4},{args:[60,65,3],want:1},{args:[65,65,3],want:4}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
