const e=`With only A and a 4-dollar budget, update a single row from low budgets to high. Identify the update that wrongly awards 6 items.

**Examples**

\`\`\`text
price = 2
value = 3
budget = 4
Output = [0, 0, 3, 3, 6]
\`\`\`

\`\`\`text
price = 2
value = 3
budget = 3
Output = [0, 0, 3, 3]
\`\`\``,t=[{title:"Find the accidental second purchase",intuition:"This experiment intentionally runs the forward update on a one-copy item. The returned row exposes the first budget at which it has bought the item twice.",approach:"Run the ascending experiment and inspect the score at two prices.",hints:["Which value will the update at twice the price read?"],code:`function solve(price, value, budget) {
    const row = Array(budget + 1).fill(0);
    for (let cash = price; cash <= budget; cash++) {
        row[cash] = Math.max(row[cash], row[cash - price] + value);
    }
    return row;
}`,pythonCode:`def solve(price, value, budget):
    row = [0] * (budget + 1)
    for cash in range(price, budget + 1):
        row[cash] = max(row[cash], row[cash - price] + value)
    return row`,englishPseudocode:{javascript:`FUNCTION find the accidental second purchase
    Start every budget at zero
    Visit affordable budgets from low to high
        Try buying from the current row at the remaining budget
        Store the larger score so later budgets can read it
    Return the row and inspect where the one-copy value is exceeded`,python:`FUNCTION find the accidental second purchase
    Start every budget at zero
    Visit affordable budgets from low to high
        Try buying from the current row at the remaining budget
        Store the larger score so later budgets can read it
    Return the row and inspect where the one-copy value is exceeded`},walkthrough:`Price 2, value 3, budget 4: the starting row is all zeros.
At 2, read budget 0 and write 3. At 3, read budget 1 and write 3.
At 4, read the newly written 3 at budget 2. Adding 3 writes 6, exposing a second purchase.
The experimental row is [0, 0, 3, 3, 6].`,pythonWalkthrough:`Price 2, value 3, budget 4: the starting row is all zeros.
At 2, read budget 0 and write 3. At 3, read budget 1 and write 3.
At 4, read the newly written 3 at budget 2. Adding 3 writes 6, exposing a second purchase.
The experimental row is [0, 0, 3, 3, 6].`,explanation:"Reading a score just written by this same item incorrectly gives the one physical item a second chance.",timeComplexity:"O(B + 1)",spaceComplexity:"O(B + 1)",variables:{B:"Largest budget in the experiment."},example:`price = 2
value = 3
budget = 4
Output = [0, 0, 3, 3, 6]`}],n=[{args:[2,3,4],want:[0,0,3,3,6]},{args:[2,3,3],want:[0,0,3,3]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
