const e=`Given only A, return the best scores for budgets 0 through 4. The row is [0, 0, 3, 3, 3].

**Examples**

\`\`\`text
price = 2
value = 3
budget = 4
Output = [0, 0, 3, 3, 3]
\`\`\`

\`\`\`text
price = 5
value = 7
budget = 2
Output = [0, 0, 0]
\`\`\``,t=[{title:"Fill the row for one offer",intuition:"For a single positive-price item, all budgets below its price must skip it. Every budget at least its price can receive exactly one copy’s value.",approach:"Fill all affordable budgets with the same one-copy value.",hints:["At what budget does the row first change?"],code:`function solve(price, value, budget) {
    const row = Array(budget + 1).fill(0);
    for (let cash = price; cash <= budget; cash++) {
        row[cash] = value;
    }
    return row;
}`,pythonCode:`def solve(price, value, budget):
    row = [0] * (budget + 1)
    for cash in range(price, budget + 1):
        row[cash] = value
    return row`,englishPseudocode:{javascript:`FUNCTION fill the row for one offer
    Give each budget a starting score of zero
    For every budget that can afford the item, record its one-copy value
    Return all scores from zero through the full budget`,python:`FUNCTION fill the row for one offer
    Give each budget a starting score of zero
    For every budget that can afford the item, record its one-copy value
    Return all scores from zero through the full budget`},walkthrough:`With price 2, value 3, and budgets 0–4, start [0, 0, 0, 0, 0].
Budgets 0 and 1 cannot buy the offer.
Budgets 2, 3 and 4 can each buy one copy. Write 3 at each.
Return [0, 0, 3, 3, 3].`,pythonWalkthrough:`With price 2, value 3, and budgets 0–4, start [0, 0, 0, 0, 0].
Budgets 0 and 1 cannot buy the offer.
Budgets 2, 3 and 4 can each buy one copy. Write 3 at each.
Return [0, 0, 3, 3, 3].`,explanation:"Being able to afford the price twice still earns one copy when this is the only physical item.",timeComplexity:"O(B + 1)",spaceComplexity:"O(B + 1)",variables:{B:"Largest whole-dollar budget."},example:`price = 2
value = 3
budget = 4
Output = [0, 0, 3, 3, 3]`}],n=[{args:[2,3,4],want:[0,0,3,3,3]},{args:[5,7,2],want:[0,0,0]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
