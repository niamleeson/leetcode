const e="For each price, return the number of consecutive days ending here whose prices are all at most today’s price. Include today.\n\n**Examples**\n\n```text\nprices = [5, 2, 4, 6]\nOutput = [1, 1, 2, 4]\n```\n\n```text\nprices = [3, 3]\nOutput = [1, 2]\n```",n=[{title:"Measure every price span",intuition:"A previously saved block may be absorbed as a whole once its highest price is no larger than today’s.",approach:"For each price, begin its span at one. While the previous block is priced at most this high. Save the merged block and record its span. Return all spans.",hints:["Why does a popped block contribute more than one day?"],code:`function solve(prices) {
    const blocks = [];
    const out = [];
    for (const price of prices) {
        let span = 1;
        while (blocks.length > 0 && blocks.at(-1)[0] <= price) {
            span += blocks.pop()[1];
        }
        blocks.push([price, span]);
        out.push(span);
    }
    return out;
}`,pythonCode:`def solve(prices):
    blocks, out = [], []
    for price in prices:
        span = 1
        while len(blocks) > 0 and blocks[-1][0] <= price:
            span += blocks.pop()[1]
        blocks.append([price, span])
        out.append(span)
    return out`,englishPseudocode:{javascript:`FUNCTION measure every price span
    For each price, begin its span at one
    While the previous block is priced at most this high:
        Pop that block and add its length
    Save the merged block and record its span
    Return all spans`,python:`FUNCTION measure every price span
    For each price, begin its span at one
    While the previous block is priced at most this high:
        Pop that block and add its length
    Save the merged block and record its span
    Return all spans`},walkthrough:`1. For [5,2,4,6], save separate one-day blocks for 5 and 2.
2. The 4 absorbs the 2, giving span 2. The 6 absorbs that two-day block and the 5, giving span 4.
3. Return [1,1,2,4].`,pythonWalkthrough:`1. For [5,2,4,6], save separate one-day blocks for 5 and 2.
2. The 4 absorbs the 2, giving span 2. The 6 absorbs that two-day block and the 5, giving span 4.
3. Return [1,1,2,4].`,explanation:"The stored span already includes every consecutive earlier day dominated by that block, so it must be added exactly once.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of days, including output and blocks"},example:`prices = [5, 2, 4, 6]
Output = [1, 1, 2, 4]`}],s=[{args:[[5,2,4,6]],want:[1,1,2,4]},{args:[[3,3]],want:[1,2]},{args:[[]],want:[]}],a={descriptionMarkdown:e,solutions:n,cases:s};export{s as cases,a as default,e as descriptionMarkdown,n as solutions};
