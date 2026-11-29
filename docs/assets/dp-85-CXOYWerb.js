const e=`Give one type two gifts and buy one copy. Compare its total of 3 items under the first-purchase rule with 2 under the one-gift-per-purchase rule.

**Examples**

\`\`\`text
gifts = 2
copies = 1
Output = [3, 2]
\`\`\`

\`\`\`text
gifts = 2
copies = 3
Output = [5, 5]
\`\`\`

\`\`\`text
gifts = 2
copies = 0
Output = [0, 0]
\`\`\``,t=[{title:"Make the sale rules disagree",intuition:"Both rules count every paid copy. Part I releases all available gifts at the first purchase; Part II releases one per paid copy until the gift supply is exhausted. Return the Part I and Part II totals in order.",approach:"Compute the total for the same purchase count using the two reward formulas.",hints:["With a single paid copy, can every gift be collected under both rules?"],code:`function solve(gifts, copies) {
    if (copies === 0) {
        return [0, 0];
    }
    const firstPurchaseRule = copies + gifts;
    const onePerCopyRule = copies + Math.min(gifts, copies);
    return [firstPurchaseRule, onePerCopyRule];
}`,pythonCode:`def solve(gifts, copies):
    if copies == 0:
        return [0, 0]
    first_purchase_rule = copies + gifts
    one_per_copy_rule = copies + min(gifts, copies)
    return [first_purchase_rule, one_per_copy_rule]`,englishPseudocode:{javascript:`FUNCTION make the sale rules disagree
    If nothing was bought, return zero under both rules
    For the first rule, add every gift to the paid items
    For the second rule, add only gifts released by those purchases
    Return both totals`,python:`FUNCTION make the sale rules disagree
    If nothing was bought, return zero under both rules
    For the first rule, add every gift to the paid items
    For the second rule, add only gifts released by those purchases
    Return both totals`},walkthrough:`One paid copy contributes 1 to both counts.
The first-purchase rule immediately adds two gifts, giving 3.
The one-per-copy rule adds only one gift on this purchase, giving 2.
Return [3, 2].`,pythonWalkthrough:`One paid copy contributes 1 to both counts.
The first-purchase rule immediately adds two gifts, giving 3.
The one-per-copy rule adds only one gift on this purchase, giving 2.
Return [3, 2].`,explanation:"When purchases are fewer than gifts, Part I can collect more gifts immediately than Part II.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`gifts = 2
copies = 1
Output = [3, 2]`}],n=[{args:[2,1],want:[3,2]},{args:[2,3],want:[5,5]},{args:[2,0],want:[0,0]}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
