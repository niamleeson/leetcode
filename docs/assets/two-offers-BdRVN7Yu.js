const e=`A costs 2 dollars and gives 3 items. B costs 3 dollars and gives 5 items. Each offer can be bought at most once. Given a nonnegative whole-dollar budget, return the most items you can get. You may leave money unspent.

**Examples**

\`\`\`text
budget = 4  →  5
budget = 5  →  8
budget = 1  →  0
\`\`\``,t=[{title:"Check each affordable combination",code:`function bestOffer(budget) {
    let best = 0;
    if (budget >= 2) best = Math.max(best, 3);
    if (budget >= 3) best = Math.max(best, 5);
    if (budget >= 5) best = Math.max(best, 8);
    return best;
}`,pythonCode:`def best_offer(budget):
    best = 0
    if budget >= 2:
        best = max(best, 3)
    if budget >= 3:
        best = max(best, 5)
    if budget >= 5:
        best = max(best, 8)
    return best`,englishPseudocode:{javascript:`FUNCTION choose the most valuable affordable combination, given the budget
    Start with value zero for choosing neither offer
    If two units of budget are available:
        Consider earning three from the first offer
    If three units of budget are available:
        Consider earning five from the second offer
    If five units of budget are available:
        Consider earning eight by taking both offers
    Return the highest affordable value`,python:`FUNCTION choose the most valuable affordable combination, given the budget
    Start with value zero for choosing neither offer
    If two units of budget are available:
        Consider earning three from the first offer
    If three units of budget are available:
        Consider earning five from the second offer
    If five units of budget are available:
        Consider earning eight by taking both offers
    Return the highest affordable value`},intuition:"With two single-use offers, you can list every possible purchase.",approach:"Consider buying neither, just A, just B, or both. Update the best count only when that combination fits the budget.",hints:["Can a budget of 4 cover the combined cost of A and B?"],explanation:"There are exactly four combinations because each offer can be chosen or skipped independently. The checks consider all four, including buying nothing. When the number of offers starts to grow, recursion can generate these combinations instead of spelling them out.",walkthrough:`Budget = 4. Start best = 0 for no offers.
A costs 2. It fits because 4 ≥ 2. Keep max(0, 3) = 3.
B costs 3. It fits because 4 ≥ 3. Keep max(3, 5) = 5.
Both cost 2 + 3 = 5. They do not fit because 4 < 5. Keep 5.
Return 5. Buy B and leave 1 dollar unspent.`,pythonWalkthrough:`Budget = 4. Start best = 0 for no offers.
A costs 2. It fits because 4 ≥ 2. Keep max(0, 3) = 3.
B costs 3. It fits because 4 ≥ 3. Keep max(3, 5) = 5.
Both cost 2 + 3 = 5. They do not fit because 4 < 5. Keep 5.
Return 5. Buy B and leave 1 dollar unspent.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},timeComplexityBreakdown:{variables:"The number of offers is fixed at two.",phases:[{label:"Compare the three nonempty combinations",cost:"O(1)"}],simplifications:["O(1)"],note:"The number of checks and stored values stays constant for any budget."},example:`budget = 4  →  5
budget = 5  →  8
budget = 1  →  0`}],n={descriptionMarkdown:e,solutions:t};export{n as default,e as descriptionMarkdown,t as solutions};
