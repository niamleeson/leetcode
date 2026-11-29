const e=`Compute that decision for every budget through 5. The new row is [0, 0, 3, 5, 5, 8].

**Examples**

\`\`\`text
previous = [0, 0, 3, 3, 3, 3]
price = 3
value = 5
Output = [0, 0, 3, 5, 5, 8]
\`\`\`

\`\`\`text
previous = [0, 0, 0]
price = 3
value = 5
Output = [0, 0, 0]
\`\`\``,n=[{title:"Fill the whole second row",intuition:"Apply the one-cell decision independently at every budget. Keep the earlier row available until the new row is complete.",approach:"Copy the earlier row and calculate all purchase candidates from the original scores.",hints:["Can filling a different cell change the earlier row?"],code:`function solve(previous, price, value) {
    const row = previous.slice();
    for (let cash = price; cash < previous.length; cash++) {
        const take = value + previous[cash - price];
        row[cash] = Math.max(previous[cash], take);
    }
    return row;
}`,pythonCode:`def solve(previous, price, value):
    row = previous.copy()
    for cash in range(price, len(previous)):
        take = value + previous[cash - price]
        row[cash] = max(previous[cash], take)
    return row`,englishPseudocode:{javascript:`FUNCTION fill the whole second row
    Copy the earlier scores for the skip choices
    For every budget that can buy the new offer:
        Add its value to the earlier score for the remainder
        Keep the larger of buying and skipping
    Return the completed new row`,python:`FUNCTION fill the whole second row
    Copy the earlier scores for the skip choices
    For every budget that can buy the new offer:
        Add its value to the earlier score for the remainder
        Keep the larger of buying and skipping
    Return the completed new row`},walkthrough:`Start with [0, 0, 3, 3, 3, 3] and new offer [3, 5]. Budgets 0, 1 and 2 keep 0, 0 and 3.
At 3, compare 3 with 5 + 0 and save 5. At 4, compare 3 with 5 + 0 and save 5.
At 5, compare 3 with 5 + 3 and save 8.
Return [0, 0, 3, 5, 5, 8].`,pythonWalkthrough:`Start with [0, 0, 3, 3, 3, 3] and new offer [3, 5]. Budgets 0, 1 and 2 keep 0, 0 and 3.
At 3, compare 3 with 5 + 0 and save 5. At 4, compare 3 with 5 + 0 and save 5.
At 5, compare 3 with 5 + 3 and save 8.
Return [0, 0, 3, 5, 5, 8].`,explanation:"Each new budget answers the same question for a different allowance.",timeComplexity:"O(B + 1)",spaceComplexity:"O(B + 1)",variables:{B:"Largest budget represented by the earlier row."},example:`previous = [0, 0, 3, 3, 3, 3]
price = 3
value = 5
Output = [0, 0, 3, 5, 5, 8]`}],t=[{args:[[0,0,3,3,3,3],3,5],want:[0,0,3,5,5,8]},{args:[[0,0,0],3,5],want:[0,0,0]}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
