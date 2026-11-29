const e=`A costs 2 dollars and gives 3 items. You can buy at most one copy. Return the best total for budgets of 1 and 2 dollars.

**Examples**

\`\`\`text
price = 2
value = 3
budget = 1
Output = 0
\`\`\`

\`\`\`text
price = 2
value = 3
budget = 2
Output = 3
\`\`\`

\`\`\`text
price = 2
value = 3
budget = 4
Output = 3
\`\`\``,t=[{title:"Buy or skip one offer",intuition:"There is just one available copy with a nonnegative value. A budget below its price rules out taking it.",approach:"Check affordability once and choose the one item if it fits.",hints:["Does leftover budget allow a second physical copy?"],code:`function solve(price, value, budget) {
    if (budget < price) {
        return 0;
    }
    return value;
}`,pythonCode:`def solve(price, value, budget):
    if budget < price:
        return 0
    return value`,englishPseudocode:{javascript:`FUNCTION buy or skip one offer
    If the item costs more than the budget, return zero
    Otherwise buy the single copy and return its value`,python:`FUNCTION buy or skip one offer
    If the item costs more than the budget, return zero
    Otherwise buy the single copy and return its value`},walkthrough:`The offer costs 2, gives 3 and the budget is 1.
The offer is unaffordable, so skip it and return 0.`,pythonWalkthrough:`The offer costs 2, gives 3 and the budget is 1.
The offer is unaffordable, so skip it and return 0.`,explanation:"Having extra money left over does not change the one-copy limit.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`price = 2
value = 3
budget = 1
Output = 0`}],n=[{args:[2,3,1],want:0},{args:[2,3,2],want:3},{args:[2,3,4],want:3}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
