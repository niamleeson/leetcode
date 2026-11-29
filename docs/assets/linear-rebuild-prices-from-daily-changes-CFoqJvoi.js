const e=`Given a starting price and the change on each following day, return the price history including the starting price.

**Examples**

\`\`\`text
first = 4
changes = [3, -2]
Output = [4, 7, 5]
\`\`\`

\`\`\`text
first = 1
changes = []
Output = [1]
\`\`\``,n=[{title:"Rebuild prices from daily changes",intuition:"Each change updates the latest price. Their running sum reconstructs the original totals.",approach:"Start with the first price, apply each change in order, and save each new price.",hints:["Which price does the second change apply to?"],code:`function solve(first, changes) {
    const prices = [first];
    let current = first;
    for (const change of changes) {
        current += change;
        prices.push(current);
    }
    return prices;
}`,pythonCode:`def solve(first, changes):
    prices = [first]
    current = first
    for change in changes:
        current += change
        prices.append(current)
    return prices`,englishPseudocode:{javascript:`FUNCTION rebuild prices from daily changes
    Record the starting price as the current price
    For each daily change:
        Increase or decrease the current price by that change
        Record the updated price
    Return every recorded price`,python:`FUNCTION rebuild prices from daily changes
    Record the starting price as the current price
    For each daily change:
        Increase or decrease the current price by that change
        Record the updated price
    Return every recorded price`},walkthrough:`1. Start at 4.
2. Apply +3 and record 7.
3. Apply -2 to 7 and record 5.
4. Return [4, 7, 5].`,pythonWalkthrough:`1. Start at 4.
2. Apply +3 and record 7.
3. Apply -2 to 7 and record 5.
4. Return [4, 7, 5].`,explanation:"Adding differences in chronological order cancels the intermediate changes.",timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1)",variables:{N:"number of daily changes"},example:`first = 4
changes = [3, -2]
Output = [4, 7, 5]`}],r=[{args:[4,[3,-2]],want:[4,7,5]},{args:[1,[]],want:[1]},{args:[0,[-2,2]],want:[0,-2,0]}],t={descriptionMarkdown:e,solutions:n,cases:r};export{r as cases,t as default,e as descriptionMarkdown,n as solutions};
