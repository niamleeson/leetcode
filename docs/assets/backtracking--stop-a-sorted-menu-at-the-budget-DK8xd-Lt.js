const e=`Given sorted positive integer prices, a valid starting index or the end, and a nonnegative budget, return prices from that index that fit the budget. Stop reading as soon as the price is too high.

**Examples**

\`\`\`text
prices = [1, 2, 5, 8]
start = 1
budget = 5
Output = [2, 5]
\`\`\`

\`\`\`text
prices = [3, 5]
start = 0
budget = 2
Output = []
\`\`\`

\`\`\`text
prices = [3]
start = 1
budget = 3
Output = []
\`\`\``,t=[{title:"Stop a sorted menu at the budget",intuition:"Increasing prices allow the first over-budget value to rule out everything after it.",approach:"Collect prices from the allowed start while they fit. End the whole scan on the first price above budget.",hints:["An exact fit is still a legal next choice."],code:`function solve(prices, start, budget) {
    const choices = [];
    for (let i = start; i < prices.length; i++) {
        if (prices[i] > budget) {
            break;
        }
        choices.push(prices[i]);
    }
    return choices;
}`,pythonCode:`def solve(prices, start, budget):
    choices = []
    for i in range(start, len(prices)):
        if prices[i] > budget:
            break
        choices.append(prices[i])
    return choices`,englishPseudocode:{javascript:`FUNCTION stop a sorted menu at the budget
    Start with no affordable choices
    Read prices from the starting position onward
        If the price exceeds the budget, finish scanning
        Otherwise record the price
    Return the recorded choices`,python:`FUNCTION stop a sorted menu at the budget
    Start with no affordable choices
    Read prices from the starting position onward
        If the price exceeds the budget, finish scanning
        Otherwise record the price
    Return the recorded choices`},walkthrough:`Start at position 1 in [1, 2, 5, 8] with budget 5.
Take 2, then take 5 because equality fits.
8 exceeds 5. Stop and return [2, 5].`,pythonWalkthrough:`Start at position 1 in [1, 2, 5, 8] with budget 5.
Take 2, then take 5 because equality fits.
8 exceeds 5. Stop and return [2, 5].`,explanation:"Breaking out of the entire sibling loop is safe only because no later candidate can be cheaper.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of prices. Space includes the affordable choices."},example:`prices = [1, 2, 5, 8]
start = 1
budget = 5
Output = [2, 5]`}],n=[{args:[[1,2,5,8],1,5],want:[2,5]},{args:[[3,5],0,2],want:[]},{args:[[3],1,3],want:[]}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
