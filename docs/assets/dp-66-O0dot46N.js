const e=`Model the same two copies with two one-copy backward passes. Check the resulting score at 6 dollars.

**Examples**

\`\`\`text
price = 2
value = 3
stock = 2
budget = 6
Output = [0, 0, 3, 3, 6, 6, 6]
\`\`\`

\`\`\`text
price = 2
value = 4
stock = 1
budget = 4
Output = [0, 0, 4, 4, 4]
\`\`\``,s=[{title:"Run one pass per physical copy",intuition:"Each descending pass offers one more physical copy. Two passes can buy two copies, even when the budget could afford three.",approach:"Give each available copy its own descending pass.",hints:["How many one-copy opportunities should two physical items create?"],code:`function solve(price, value, stock, budget) {
    const row = Array(budget + 1).fill(0);
    for (let copy = 0; copy < stock; copy++) {
        for (let cash = budget; cash >= price; cash--) {
            row[cash] = Math.max(row[cash], row[cash - price] + value);
        }
    }
    return row;
}`,pythonCode:`def solve(price, value, stock, budget):
    row = [0] * (budget + 1)
    for copy in range(stock):
        for cash in range(budget, price - 1, -1):
            row[cash] = max(row[cash], row[cash - price] + value)
    return row`,englishPseudocode:{javascript:`FUNCTION run one pass per physical copy
    Initialize all scores to zero
    For each available copy:
        Scan budgets downward so this pass uses the new copy at most once
        Compare skipping it with adding it to the lower budget’s earlier answer
    Return the scores after all copies have been considered`,python:`FUNCTION run one pass per physical copy
    Initialize all scores to zero
    For each available copy:
        Scan budgets downward so this pass uses the new copy at most once
        Compare skipping it with adding it to the lower budget’s earlier answer
    Return the scores after all copies have been considered`},walkthrough:`Price 2, value 3, stock 2, budget 6. The starting row has seven zeros.
First descending pass writes 3 at budgets 6, 5, 4, 3, 2 because all lower sources are zero.
Second descending pass at 6, 5 and 4 reads a one-copy score of 3 and writes 6. At 3 and 2 it still reads zero and keeps 3.
Return [0, 0, 3, 3, 6, 6, 6]. Budget 6 earns 6.`,pythonWalkthrough:`Price 2, value 3, stock 2, budget 6. The starting row has seven zeros.
First descending pass writes 3 at budgets 6, 5, 4, 3, 2 because all lower sources are zero.
Second descending pass at 6, 5 and 4 reads a one-copy score of 3 and writes 6. At 3 and 2 it still reads zero and keeps 3.
Return [0, 0, 3, 3, 6, 6, 6]. Budget 6 earns 6.`,explanation:"A later pass can extend an earlier copy’s purchase without allowing repeated use within a single pass.",timeComplexity:"O((S + 1) × (B + 1))",spaceComplexity:"O(B + 1)",variables:{S:"Stock of physical copies.",B:"Whole-dollar budget."},example:`price = 2
value = 3
stock = 2
budget = 6
Output = [0, 0, 3, 3, 6, 6, 6]`}],n=[{args:[2,3,2,6],want:[0,0,3,3,6,6,6]},{args:[2,4,1,4],want:[0,0,4,4,4]}],a={descriptionMarkdown:e,solutions:s,cases:n};export{n as cases,a as default,e as descriptionMarkdown,s as solutions};
