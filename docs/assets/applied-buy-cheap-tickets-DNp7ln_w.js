const e=`Each ticket can be bought once and admits one person. Given a list of positive integer prices and a nonnegative budget, return the maximum number of tickets you can buy.

**Examples**

\`\`\`text
prices = [5, 1, 3]
budget = 4
Output = 2
\`\`\`

\`\`\`text
prices = [2, 3]
budget = 1
Output = 0
\`\`\``,t=[{title:"Admit as many people as the budget allows",intuition:"For any fixed number of tickets, the cheapest tickets use the smallest total budget.",approach:"Arrange the tickets from lowest to highest price. Start with no tickets purchased. For each ticket in that order: If its price exceeds the remaining money, finish shopping. Otherwise pay its price and count one purchase. Return the number purchased.",hints:["Once the cheapest remaining ticket is too expensive, could a later ticket fit?"],code:`function solve(prices, budget) {
    const sorted = [...prices].sort((a, b) => a - b);
    let count = 0;
    for (const price of sorted) {
        if (price > budget) break;
        budget -= price;
        count++;
    }
    return count;
}`,pythonCode:`def solve(prices, budget):
    count = 0
    for price in sorted(prices):
        if price > budget:
            break
        budget -= price
        count += 1
    return count`,englishPseudocode:{javascript:`FUNCTION Admit as many people as the budget allows with prices, budget
    Arrange the tickets from lowest to highest price.
    Start with no tickets purchased.
    For each ticket in that order:
        If its price exceeds the remaining money, finish shopping.
        Otherwise pay its price and count one purchase.
    Return the number purchased.`,python:`FUNCTION Admit as many people as the budget allows with prices, budget
    Arrange the tickets from lowest to highest price.
    Start with no tickets purchased.
    For each ticket in that order:
        If its price exceeds the remaining money, finish shopping.
        Otherwise pay its price and count one purchase.
    Return the number purchased.`},walkthrough:`1. Sorted prices are [1, 3, 5]. Begin with 4.
2. Buy the 1-price ticket. Money falls to 3; count is 1.
3. Buy the 3-price ticket. Money falls to 0; count is 2.
4. The 5-price ticket cannot fit. Return 2.`,pythonWalkthrough:`1. Sorted prices are [1, 3, 5]. Begin with 4.
2. Buy the 1-price ticket. Money falls to 3; count is 1.
3. Buy the 3-price ticket. Money falls to 0; count is 2.
4. The 5-price ticket cannot fit. Return 2.`,explanation:"Any selection of three tickets costs at least as much as the three cheapest, so failing to afford the next cheapest proves the current count is optimal.",timeComplexity:"O(N log N)",spaceComplexity:"O(N)",variables:{N:"number of tickets"},example:`prices = [5, 1, 3]
budget = 4
Output = 2`}],n=[{args:[[5,1,3],4],want:2},{args:[[2,3],1],want:0},{args:[[],8],want:0}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
