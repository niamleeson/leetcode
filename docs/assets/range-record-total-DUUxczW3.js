const t=`A register has a running total and a list of totals from earlier sales. Add one new price to the running total, append that updated total to history, and return history. You may modify history.

**Examples**

\`\`\`text
history = [4, 7]
total = 7
price = 2
Output = [4, 7, 9]
\`\`\`

\`\`\`text
history = []
total = 0
price = 5
Output = [5]
\`\`\``,e=[{title:"Record the total after one more price",intuition:"Recording just the final total loses the earlier totals. Each sale produces one new entry.",hints:["For a price of 2 and a previous total of 7, should the new entry be 2, 7, or 9?"],approach:"Apply the familiar total update once, then save the value after the update.",code:`function solve(history, total, price) {
    total += price;
    history.push(total);
    return history;
}`,pythonCode:`def solve(history, total, price):
    total += price
    history.append(total)
    return history`,englishPseudocode:{javascript:`FUNCTION record one total
    Add the new price to the amount already spent
    Append that updated amount to the earlier totals
    Return the history`,python:`FUNCTION record one total
    Add the new price to the amount already spent
    Append that updated amount to the earlier totals
    Return the history`},walkthrough:"The register shows 7 after totals [4, 7]. The next price is 2. The new total is 9, so the history becomes [4, 7, 9].",pythonWalkthrough:"The register shows 7 after totals [4, 7]. The next price is 2. The new total is 9, so the history becomes [4, 7, 9].",explanation:"Each entry records the total immediately after one purchase. A price of zero produces the same total as the previous entry.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`history = [4, 7]
total = 7
price = 2
Output = [4, 7, 9]`}],o=[{args:[[4,7],7,2],want:[4,7,9]},{args:[[],0,5],want:[5]},{args:[[3],3,0],want:[3,3]}],a={descriptionMarkdown:t,solutions:e,cases:o};export{o as cases,a as default,t as descriptionMarkdown,e as solutions};
