const e=`Revisit the 4-dollar, one-type example. Show why reading the current row at 2 dollars now gives the correct score of 6.

**Examples**

\`\`\`text
price = 2
value = 3
budget = 4
Output = [0, 0, 3, 3, 6]
\`\`\`

\`\`\`text
price = 1
value = 2
budget = 3
Output = [0, 2, 4, 6]
\`\`\``,t=[{title:"Use a newly updated budget",intuition:"A forward scan deliberately reads a score that may already include this reusable type. That gives the current budget the option of buying one more copy.",approach:"Scan upward so each purchase can extend a row value already improved by this type.",hints:["Which earlier improvement should another reusable copy be able to extend?"],code:`function solve(price, value, budget) {
    const row = Array(budget + 1).fill(0);
    for (let cash = price; cash <= budget; cash++) {
        row[cash] = Math.max(row[cash], row[cash - price] + value);
    }
    return row;
}`,pythonCode:`def solve(price, value, budget):
    row = [0] * (budget + 1)
    for cash in range(price, budget + 1):
        row[cash] = max(row[cash], row[cash - price] + value)
    return row`,englishPseudocode:{javascript:`FUNCTION use a newly updated budget
    Start every budget with zero points
    Visit affordable budgets from lowest to highest
        Use the best score at the remaining budget and add one more copy
        Save the better of buying and keeping the current score
    Return all scores`,python:`FUNCTION use a newly updated budget
    Start every budget with zero points
    Visit affordable budgets from lowest to highest
        Use the best score at the remaining budget and add one more copy
        Save the better of buying and keeping the current score
    Return all scores`},walkthrough:`Price 2 and value 3: budgets 0 and 1 start at zero.
At 2, buying from 0 gives 3. At 3, buying from 1 also gives 3.
At 4, buying from the updated 2 gives 3 + 3 = 6, a legal second copy.
Return [0, 0, 3, 3, 6].`,pythonWalkthrough:`Price 2 and value 3: budgets 0 and 1 start at zero.
At 2, buying from 0 gives 3. At 3, buying from 1 also gives 3.
At 4, buying from the updated 2 gives 3 + 3 = 6, a legal second copy.
Return [0, 0, 3, 3, 6].`,explanation:"The same behavior that duplicated a one-copy purchase now models the unlimited supply correctly.",timeComplexity:"O(B + 1)",spaceComplexity:"O(B + 1)",variables:{B:"Largest budget in the row."},example:`price = 2
value = 3
budget = 4
Output = [0, 0, 3, 3, 6]`}],n=[{args:[2,3,4],want:[0,0,3,3,6]},{args:[1,2,3],want:[0,2,4,6]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
