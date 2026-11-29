const e=`A copy costs 2 dollars. Find the best total for budgets 0 through 6 by buying the first copy once and giving each later copy regular value.

**Examples**

\`\`\`text
price = 2
gifts = 2
budget = 6
Output = [0, 0, 3, 3, 4, 4, 5]
\`\`\`

\`\`\`text
price = 3
gifts = 0
budget = 4
Output = [0, 0, 0, 1, 1]
\`\`\``,t=[{title:"Solve one bonus type within a budget",intuition:"Separate one copy worth one plus all gifts from unlimited regular copies worth one. Giving the rewarded copy a backward pass prevents collecting its bundle again.",approach:"Offer the first copy once, then allow unlimited copies with regular value.",hints:["Which pass should be limited to a single use of the bonus?"],code:`function solve(price, gifts, budget) {
    const row = Array(budget + 1).fill(0);
    for (let cash = budget; cash >= price; cash--) {
        row[cash] = Math.max(row[cash], row[cash - price] + 1 + gifts);
    }
    for (let cash = price; cash <= budget; cash++) {
        row[cash] = Math.max(row[cash], row[cash - price] + 1);
    }
    return row;
}`,pythonCode:`def solve(price, gifts, budget):
    row = [0] * (budget + 1)
    for cash in range(budget, price - 1, -1):
        row[cash] = max(row[cash], row[cash - price] + 1 + gifts)
    for cash in range(price, budget + 1):
        row[cash] = max(row[cash], row[cash - price] + 1)
    return row`,englishPseudocode:{javascript:`FUNCTION solve one bonus type within a budget
    Initialize every budget with zero earned items
    Scan affordable budgets backward to offer the rewarded first copy once
    Scan affordable budgets forward to allow another regular copy
    Return the best item count for each budget`,python:`FUNCTION solve one bonus type within a budget
    Initialize every budget with zero earned items
    Scan affordable budgets backward to offer the rewarded first copy once
    Scan affordable budgets forward to allow another regular copy
    Return the best item count for each budget`},walkthrough:`Price 2, gifts 2, budget 6. Start with seven zeros.
The backward reward pass writes 3 at budgets 6, 5, 4, 3 and 2. The row is [0, 0, 3, 3, 3, 3, 3].
The regular pass keeps 3 at 2 and 3, raises 4 and 5 to 4, then raises 6 to 5 using the new value 4 at budget 4.
Return [0, 0, 3, 3, 4, 4, 5].`,pythonWalkthrough:`Price 2, gifts 2, budget 6. Start with seven zeros.
The backward reward pass writes 3 at budgets 6, 5, 4, 3 and 2. The row is [0, 0, 3, 3, 3, 3, 3].
The regular pass keeps 3 at 2 and 3, raises 4 and 5 to 4, then raises 6 to 5 using the new value 4 at budget 4.
Return [0, 0, 3, 3, 4, 4, 5].`,explanation:"Both kinds of copies have the same price; a plan using this type can take its rewarded copy first.",timeComplexity:"O(B + 1)",spaceComplexity:"O(B + 1)",variables:{B:"Whole-dollar budget. The price must be positive."},example:`price = 2
gifts = 2
budget = 6
Output = [0, 0, 3, 3, 4, 4, 5]`}],a=[{args:[2,2,6],want:[0,0,3,3,4,4,5]},{args:[3,0,4],want:[0,0,0,1,1]}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
