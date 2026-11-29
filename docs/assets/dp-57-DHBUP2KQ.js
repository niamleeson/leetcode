const e=`A costs 2 and earns 3 points. B costs 3 and earns 5. For budgets zero through five, return the best score for each exact spend, marking unreachable amounts. At budget four both items individually fit but no selection spends four.

**Examples**

\`\`\`text
offers = [[2, 3], [3, 5]]
target = 5
Output = [0, null, 3, 5, null, 8]
\`\`\`

\`\`\`text
offers = []
target = 2
Output = [0, null, null]
\`\`\``,n=[{title:"Fill an exact-spending row",intuition:"An exact row starts with only zero spending reachable. For each [price, value] offer, a purchase is legal only if the earlier row can spend the remainder exactly.",approach:"Keep one row per item and allow purchases only from reachable exact remainders.",hints:["Can you extend an amount that still has no exact purchase?"],code:`function solve(offers, target) {
    const rows = [Array(target + 1).fill(null)];
    rows[0][0] = 0;
    for (const [price, value] of offers) {
        const previous = rows.at(-1);
        const row = previous.slice();
        for (let cash = price; cash <= target; cash++) {
            const rest = previous[cash - price];
            if (rest !== null) {
                const take = rest + value;
                if (row[cash] === null || take > row[cash]) {
                    row[cash] = take;
                }
            }
        }
        rows.push(row);
    }
    return rows.at(-1);
}`,pythonCode:`def solve(offers, target):
    rows = [[None] * (target + 1)]
    rows[0][0] = 0
    for price, value in offers:
        previous = rows[-1]
        row = previous.copy()
        for cash in range(price, target + 1):
            rest = previous[cash - price]
            if rest is not None:
                take = rest + value
                if row[cash] is None or take > row[cash]:
                    row[cash] = take
        rows.append(row)
    return rows[-1]`,englishPseudocode:{javascript:`FUNCTION fill an exact-spending row
    In the empty row, give only zero spending a score
    For each one-copy offer:
        Copy the previous row to preserve skips
        For each budget that fits the price:
            If the previous row can fill the remainder, compare the purchase score with skipping
        Save the new row
    Return all exact scores after the last offer`,python:`FUNCTION fill an exact-spending row
    In the empty row, give only zero spending a score
    For each one-copy offer:
        Copy the previous row to preserve skips
        For each budget that fits the price:
            If the previous row can fill the remainder, compare the purchase score with skipping
        Save the new row
    Return all exact scores after the last offer`},walkthrough:`At target 5 the empty row is [0, null, null, null, null, null].
A costs 2 and gives 3. Only remainder zero is reachable, giving [0, null, 3, null, null, null].
B costs 3 and gives 5. At 3, zero remains and the new score is 5. At 4, remainder 1 is impossible. At 5, remainder 2 gives 3, for total 8.
Return [0, null, 3, 5, null, 8].`,pythonWalkthrough:`At target 5 the empty row is [0, null, null, null, null, null].
A costs 2 and gives 3. Only remainder zero is reachable, giving [0, null, 3, null, null, null].
B costs 3 and gives 5. At 3, zero remains and the new score is 5. At 4, remainder 1 is impossible. At 5, remainder 2 gives 3, for total 8.
Return [0, null, 3, 5, null, 8].`,explanation:"A copied skip keeps existing exact scores while a legal purchase adds exactly its price to a formerly reachable sum.",timeComplexity:"O((N + 1) × (B + 1))",spaceComplexity:"O((N + 1) × (B + 1))",variables:{N:"Number of offers.",B:"Largest exact spending target."},example:`offers = [[2, 3], [3, 5]]
target = 5
Output = [0, null, 3, 5, null, 8]`}],r=[{args:[[[2,3],[3,5]],5],want:[0,null,3,5,null,8]},{args:[[],2],want:[0,null,null]}],t={descriptionMarkdown:e,solutions:n,cases:r};export{r as cases,t as default,e as descriptionMarkdown,n as solutions};
