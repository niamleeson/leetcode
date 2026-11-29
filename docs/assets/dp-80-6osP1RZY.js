const e=`Model the two rewarded copies as two one-copy passes and later copies as unlimited regular purchases. At price 2 and budget 6, return 5.

**Examples**

\`\`\`text
price = 2
gifts = 2
budget = 6
Output = 5
\`\`\`

\`\`\`text
price = 2
gifts = 0
budget = 5
Output = 2
\`\`\`

\`\`\`text
price = 4
gifts = 3
budget = 1
Output = 0
\`\`\``,t=[{title:"Spend a budget on a limited number of rewarded copies",intuition:"Each gift is one opportunity to buy a copy worth two items. Use a separate backward pass per gift, then a forward pass for reusable regular copies.",approach:"Offer one rewarded copy per available gift, then allow unlimited regular purchases.",hints:["How many separate passes may give a gain of two?"],code:`function solve(price, gifts, budget) {
    const row = Array(budget + 1).fill(0);
    for (let gift = 0; gift < gifts; gift++) {
        for (let cash = budget; cash >= price; cash--) {
            row[cash] = Math.max(row[cash], row[cash - price] + 2);
        }
    }
    for (let cash = price; cash <= budget; cash++) {
        row[cash] = Math.max(row[cash], row[cash - price] + 1);
    }
    return row[budget];
}`,pythonCode:`def solve(price, gifts, budget):
    row = [0] * (budget + 1)
    for gift in range(gifts):
        for cash in range(budget, price - 1, -1):
            row[cash] = max(row[cash], row[cash - price] + 2)
    for cash in range(price, budget + 1):
        row[cash] = max(row[cash], row[cash - price] + 1)
    return row[budget]`,englishPseudocode:{javascript:`FUNCTION spend a budget on a limited number of rewarded copies
    Start with zero items at every budget
    For each available gift:
        Scan budgets backward to buy its rewarded copy at most once
    Scan budgets forward to offer extra paid copies worth one
    Return the largest count within the full budget`,python:`FUNCTION spend a budget on a limited number of rewarded copies
    Start with zero items at every budget
    For each available gift:
        Scan budgets backward to buy its rewarded copy at most once
    Scan budgets forward to offer extra paid copies worth one
    Return the largest count within the full budget`},walkthrough:`With price 2, two gifts and budget 6, the first backward pass gives [0, 0, 2, 2, 2, 2, 2].
The second pass can use earlier 2s at budgets 2, 3, and 4, giving [0, 0, 2, 2, 4, 4, 4].
Extra regular copies keep scores 2, 2, 4, 4 for budgets 2 through 5. At 6 they raise the score from 4 to 4 + 1.
Return 5.`,pythonWalkthrough:`With price 2, two gifts and budget 6, the first backward pass gives [0, 0, 2, 2, 2, 2, 2].
The second pass can use earlier 2s at budgets 2, 3, and 4, giving [0, 0, 2, 2, 4, 4, 4].
Extra regular copies keep scores 2, 2, 4, 4 for budgets 2 through 5. At 6 they raise the score from 4 to 4 + 1.
Return 5.`,explanation:"One backward pass per gift caps the total rewarded copies even when money remains.",timeComplexity:"O((G + 1) × (B + 1))",spaceComplexity:"O(B + 1)",variables:{G:"Number of gifts available.",B:"Whole-dollar budget. Prices are positive."},example:`price = 2
gifts = 2
budget = 6
Output = 5`}],a=[{args:[2,2,6],want:5},{args:[2,0,5],want:2},{args:[4,3,1],want:0}],r={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,r as default,e as descriptionMarkdown,t as solutions};
