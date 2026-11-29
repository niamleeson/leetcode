const e="Prices are integers. Return the change from each price to the next, in order. A decrease should be negative.\n\n**Examples**\n\n```text\nprices = [4, 7, 5]\nOutput = [3, -2]\n```\n\n```text\nprices = [8]\nOutput = []\n```",n=[{title:"Read each adjacent price change",intuition:"A difference records what changed between two neighboring totals.",approach:"Subtract the earlier price from the later price for each pair.",hints:["How can a decrease be represented without another flag?"],code:`function solve(prices) {
    const changes = [];
    for (let i = 1; i < prices.length; i++) changes.push(prices[i] - prices[i - 1]);
    return changes;
}`,pythonCode:`def solve(prices):
    return [prices[i] - prices[i - 1] for i in range(1, len(prices))]`,englishPseudocode:{javascript:`FUNCTION read each adjacent price change
    Start with an empty list of changes
    For each price after the first:
        Record how much it rose or fell since the previous price
    Return the changes`,python:`FUNCTION read each adjacent price change
    Start with an empty list of changes
    For each price after the first:
        Record how much it rose or fell since the previous price
    Return the changes`},walkthrough:`1. For [4, 7, 5], the move from 4 to 7 is an increase of 3.
2. The move from 7 to 5 is a decrease of 2.
3. Return [3, -2].`,pythonWalkthrough:`1. For [4, 7, 5], the move from 4 to 7 is an increase of 3.
2. The move from 7 to 5 is a decrease of 2.
3. Return [3, -2].`,explanation:"One change links each neighboring pair in the sequence.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of prices"},example:`prices = [4, 7, 5]
Output = [3, -2]`}],r=[{args:[[4,7,5]],want:[3,-2]},{args:[[8]],want:[]},{args:[[]],want:[]}],t={descriptionMarkdown:e,solutions:n,cases:r};export{r as cases,t as default,e as descriptionMarkdown,n as solutions};
