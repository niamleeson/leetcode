const e=`One type costs 2 dollars and gives 3 items, but only two copies exist. Find the best total at 6 dollars by trying zero, one, or two copies.

**Examples**

\`\`\`text
price = 2
value = 3
stock = 2
budget = 6
Output = 6
\`\`\`

\`\`\`text
price = 2
value = 3
stock = 2
budget = 3
Output = 3
\`\`\`

\`\`\`text
price = 2
value = 3
stock = 0
budget = 5
Output = 0
\`\`\``,t=[{title:"Allow two copies",intuition:"A quantity must satisfy the stock limit as well as the budget. Enumerate the affordable counts up to the number of physical copies.",approach:"Try quantities only while the stock and budget both allow them.",hints:["Which limit prevents a third copy when funds would cover it?"],code:`function solve(price, value, stock, budget) {
    let best = 0;
    for (let count = 0; count <= stock; count++) {
        if (count * price > budget) {
            break;
        }
        best = Math.max(best, count * value);
    }
    return best;
}`,pythonCode:`def solve(price, value, stock, budget):
    best = 0
    for count in range(stock + 1):
        if count * price > budget:
            break
        best = max(best, count * value)
    return best`,englishPseudocode:{javascript:`FUNCTION allow two copies
    Start with zero value from buying nothing
    Try each quantity up to the available stock
        Stop if its price exceeds the budget
        Otherwise keep its total value when larger
    Return the best affordable value`,python:`FUNCTION allow two copies
    Start with zero value from buying nothing
    Try each quantity up to the available stock
        Stop if its price exceeds the budget
        Otherwise keep its total value when larger
    Return the best affordable value`},walkthrough:`Two copies in stock, each price 2 and value 3; budget 6.
Zero copies cost 0 and earn 0. One costs 2 and earns 3. Two cost 4 and earn 6.
The stock runs out before a third purchase. Return 6.`,pythonWalkthrough:`Two copies in stock, each price 2 and value 3; budget 6.
Zero copies cost 0 and earn 0. One costs 2 and earns 3. Two cost 4 and earn 6.
The stock runs out before a third purchase. Return 6.`,explanation:"Each tested quantity uses the sole type, so exhausting the affordable quantities covers every legal selection.",timeComplexity:"O(S + 1)",spaceComplexity:"O(1)",variables:{S:"Number of available copies. This is the maximum number of purchase counts to check."},example:`price = 2
value = 3
stock = 2
budget = 6
Output = 6`}],n=[{args:[2,3,2,6],want:6},{args:[2,3,2,3],want:3},{args:[2,3,0,5],want:0}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
