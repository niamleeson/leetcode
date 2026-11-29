const e=`Repeat the same one-item experiment from high budgets to low. Show which old answer the update for 4 dollars reads.

**Examples**

\`\`\`text
price = 2
value = 3
budget = 4
Output = [0, 0, 3, 3, 3]
\`\`\`

\`\`\`text
price = 1
value = 2
budget = 2
Output = [0, 2, 2]
\`\`\``,t=[{title:"Prevent the second purchase",intuition:"A descending scan reads the lower budget before it has included this item. That source still represents zero copies.",approach:"Start at the maximum budget and move down one budget at a time.",hints:["Which scan reaches the larger budget while the smaller source is still untouched?"],code:`function solve(price, value, budget) {
    const row = Array(budget + 1).fill(0);
    for (let cash = budget; cash >= price; cash--) {
        row[cash] = Math.max(row[cash], row[cash - price] + value);
    }
    return row;
}`,pythonCode:`def solve(price, value, budget):
    row = [0] * (budget + 1)
    for cash in range(budget, price - 1, -1):
        row[cash] = max(row[cash], row[cash - price] + value)
    return row`,englishPseudocode:{javascript:`FUNCTION prevent the second purchase
    Initialize the budget row with zero values
    Visit affordable budgets from highest to lowest
        Try taking the item using the still-unchanged lower budget
        Keep the better score
    Return the one-copy row`,python:`FUNCTION prevent the second purchase
    Initialize the budget row with zero values
    Visit affordable budgets from highest to lowest
        Try taking the item using the still-unchanged lower budget
        Keep the better score
    Return the one-copy row`},walkthrough:`Start [0, 0, 0, 0, 0] for price 2 and value 3.
At 4, budget 2 still has its old zero, so write 3.
At 3, budget 1 is zero; write 3. At 2, budget 0 is zero; write 3.
Return [0, 0, 3, 3, 3].`,pythonWalkthrough:`Start [0, 0, 0, 0, 0] for price 2 and value 3.
At 4, budget 2 still has its old zero, so write 3.
At 3, budget 1 is zero; write 3. At 2, budget 0 is zero; write 3.
Return [0, 0, 3, 3, 3].`,explanation:"Lower-budget entries still describe the earlier item set when a larger budget reads them.",timeComplexity:"O(B + 1)",spaceComplexity:"O(B + 1)",variables:{B:"Largest whole-dollar budget."},example:`price = 2
value = 3
budget = 4
Output = [0, 0, 3, 3, 3]`}],r=[{args:[2,3,4],want:[0,0,3,3,3]},{args:[1,2,2],want:[0,2,2]}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
