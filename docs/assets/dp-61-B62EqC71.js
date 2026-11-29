const e=`One type costs 2 dollars and gives 3 items. With unlimited stock, return the best totals for budgets 0 through 4.

**Examples**

\`\`\`text
price = 2
value = 3
budget = 4
Output = [0, 0, 3, 3, 6]
\`\`\`

\`\`\`text
price = 3
value = 2
budget = 3
Output = [0, 0, 0, 2]
\`\`\``,t=[{title:"Buy the same item twice",intuition:"With just one type, the best number of copies for a budget is the number of whole prices that fit. Every additional copy contributes the same nonnegative value.",approach:"Compute the affordable copy count for each budget, then multiply by the per-copy value.",hints:["How many whole prices fit within the next budget?"],code:`function solve(price, value, budget) {
    const row = [];
    for (let cash = 0; cash <= budget; cash++) {
        const copies = Math.floor(cash / price);
        row.push(copies * value);
    }
    return row;
}`,pythonCode:`def solve(price, value, budget):
    row = []
    for cash in range(budget + 1):
        copies = cash // price
        row.append(copies * value)
    return row`,englishPseudocode:{javascript:`FUNCTION buy the same item twice
    For every budget from zero through the limit:
        Find how many complete copies that budget can buy
        Record their combined value
    Return the scores for all budgets`,python:`FUNCTION buy the same item twice
    For every budget from zero through the limit:
        Find how many complete copies that budget can buy
        Record their combined value
    Return the scores for all budgets`},walkthrough:`Price 2, value 3. Budgets 0 and 1 buy zero copies, giving 0 and 0.
Budgets 2 and 3 buy one copy each, giving 3 and 3.
Budget 4 buys two copies, giving 6.
Return [0, 0, 3, 3, 6].`,pythonWalkthrough:`Price 2, value 3. Budgets 0 and 1 buy zero copies, giving 0 and 0.
Budgets 2 and 3 buy one copy each, giving 3 and 3.
Budget 4 buys two copies, giving 6.
Return [0, 0, 3, 3, 6].`,explanation:"Here surplus budget smaller than one more price cannot change the answer.",timeComplexity:"O(B + 1)",spaceComplexity:"O(B + 1)",variables:{B:"Maximum budget. The price must be positive."},example:`price = 2
value = 3
budget = 4
Output = [0, 0, 3, 3, 6]`}],n=[{args:[2,3,4],want:[0,0,3,3,6]},{args:[3,2,3],want:[0,0,0,2]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
