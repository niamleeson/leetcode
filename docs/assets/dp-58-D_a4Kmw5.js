const e=`Use those two rows at budget five to return the selected items. If the best score came from buying B, move back to the A row with two dollars left.

**Examples**

\`\`\`text
offers = [[2, 3], [3, 5]]
target = 5
Output = [0, 1]
\`\`\`

\`\`\`text
offers = [[2, 3]]
target = 1
Output = null
\`\`\`

\`\`\`text
offers = []
target = 0
Output = []
\`\`\``,n=[{title:"Recover an exact purchase",intuition:"Recover a selection by comparing adjacent exact-spending rows. If the previous row already achieves the current score, skipping is valid. Return indices in original order or null when unreachable.",approach:"Trace a reachable score backward through the saved rows and deduct the price of each required offer.",hints:["How can a difference between neighboring rows reveal a purchase?"],code:`function solve(offers, target) {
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
    if (rows.at(-1)[target] === null) {
        return null;
    }
    const chosen = [];
    let cash = target;
    for (let i = offers.length - 1; i >= 0; i--) {
        if (rows[i + 1][cash] !== rows[i][cash]) {
            chosen.push(i);
            cash -= offers[i][0];
        }
    }
    chosen.reverse();
    return chosen;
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

    if rows[-1][target] is None:
        return None
    chosen = []
    cash = target
    for i in range(len(offers) - 1, -1, -1):
        if rows[i + 1][cash] != rows[i][cash]:
            chosen.append(i)
            cash -= offers[i][0]
    chosen.reverse()
    return chosen`,englishPseudocode:{javascript:`FUNCTION recover an exact purchase
    Fill exact-spending rows, retaining each row
    If the final target is unreachable, return no selection
    Visit offers from last to first:
        If removing the offer changes the best score, record it and subtract its price
        Otherwise keep the same remaining target
    Return the chosen positions in original order`,python:`FUNCTION recover an exact purchase
    Fill exact-spending rows, retaining each row
    If the final target is unreachable, return no selection
    Visit offers from last to first:
        If removing the offer changes the best score, record it and subtract its price
        Otherwise keep the same remaining target
    Return the chosen positions in original order`},walkthrough:`For [2,3] and [3,5] at budget 5, the empty row reaches only 0. A adds exact total 2 with score 3. B adds 3 with score 5 and 5 with score 8.
At total 5 the B row holds 8, while the A row cannot fill 5. Take B at index 1 and move to total 2.
At total 2 the A row holds 3, while the empty row cannot fill 2. Take A at index 0.
Reverse [1, 0] and return [0, 1].`,pythonWalkthrough:`For [2,3] and [3,5] at budget 5, the empty row reaches only 0. A adds exact total 2 with score 3. B adds 3 with score 5 and 5 with score 8.
At total 5 the B row holds 8, while the A row cannot fill 5. Take B at index 1 and move to total 2.
At total 2 the A row holds 3, while the empty row cannot fill 2. Take A at index 0.
Reverse [1, 0] and return [0, 1].`,explanation:"Once a chosen offer has been deducted, the earlier row describes exactly the remaining part of that selection.",timeComplexity:"O((N + 1) × (B + 1))",spaceComplexity:"O((N + 1) × (B + 1))",variables:{N:"Number of offers.",B:"Exact budget."},example:`offers = [[2, 3], [3, 5]]
target = 5
Output = [0, 1]`}],t=[{args:[[[2,3],[3,5]],5],want:[0,1]},{args:[[[2,3]],1],want:null},{args:[[],0],want:[]}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
