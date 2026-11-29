const t=`With one 2-dollar item, list the attainable spending totals through 3 dollars. Zero and two are attainable.

**Examples**

\`\`\`text
price = 2
budget = 3
Output = [0, 2]
\`\`\`

\`\`\`text
price = 4
budget = 3
Output = [0]
\`\`\``,e=[{title:"Mark attainable totals",intuition:"The only two selections from one positive-price item are to spend nothing or to spend its full price. Return the attainable totals in ascending order.",approach:"List zero and add the item’s price only if it fits.",hints:["What does selecting no items spend?"],code:`function solve(price, budget) {
    const totals = [0];
    if (price <= budget) {
        totals.push(price);
    }
    return totals;
}`,pythonCode:`def solve(price, budget):
    totals = [0]
    if price <= budget:
        totals.append(price)
    return totals`,englishPseudocode:{javascript:`FUNCTION mark attainable totals
    Record zero for the empty selection
    If the one item fits, record its price as another exact total
    Return the attainable totals`,python:`FUNCTION mark attainable totals
    Record zero for the empty selection
    If the one item fits, record its price as another exact total
    Return the attainable totals`},walkthrough:`With price 2 and budget 3, skipping gives 0.
Buying once spends 2, which fits.
There is no selection spending 1 or 3. Return [0, 2].`,pythonWalkthrough:`With price 2 and budget 3, skipping gives 0.
Buying once spends 2, which fits.
There is no selection spending 1 or 3. Return [0, 2].`,explanation:"An allowance of three does not make every spending total through three attainable.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`price = 2
budget = 3
Output = [0, 2]`}],n=[{args:[2,3],want:[0,2]},{args:[4,3],want:[0]}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
