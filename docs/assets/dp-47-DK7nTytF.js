const e=`Put two distinct 2-dollar offers before C. With 4 dollars, buying either one and skipping the other reaches C with the same 2 dollars left.

**Examples**

\`\`\`text
first_price = 2
second_price = 2
budget = 4
Output = [[2, 2], [2, 2]]
\`\`\`

\`\`\`text
first_price = 2
second_price = 3
budget = 4
Output = [[2, 2], [2, 1]]
\`\`\``,t=[{title:"Find a repeated shopper state",intuition:"Compare two histories where both first offers individually fit: buy only the first, or buy only the second. Both now face the third offer at index 2. Identify the future state of each shopper.",approach:"Compare the next index and the remaining dollars after each history.",hints:["Which details about the purchases already made can affect future choices?"],code:`function solve(firstPrice, secondPrice, budget) {
    const leftAfterFirst = budget - firstPrice;
    const leftAfterSecond = budget - secondPrice;
    return [[2, leftAfterFirst], [2, leftAfterSecond]];
}`,pythonCode:`def solve(first_price, second_price, budget):
    left_after_first = budget - first_price
    left_after_second = budget - second_price
    return [[2, left_after_first], [2, left_after_second]]`,englishPseudocode:{javascript:`FUNCTION find a repeated shopper state
    After buying only the first offer, record the third offer and the money left
    After buying only the second offer, record the third offer and the money left
    Return the two states for comparison`,python:`FUNCTION find a repeated shopper state
    After buying only the first offer, record the third offer and the money left
    After buying only the second offer, record the third offer and the money left
    Return the two states for comparison`},walkthrough:`Start with 4 dollars.
Buy the first 2-dollar offer and skip the second. The next offer has index 2 and the budget is 2.
Skip the first and buy the second for 2. The same third offer and 2 dollars remain.
Return [[2, 2], [2, 2]].`,pythonWalkthrough:`Start with 4 dollars.
Buy the first 2-dollar offer and skip the second. The next offer has index 2 and the budget is 2.
Skip the first and buy the second for 2. The same third offer and 2 dollars remain.
Return [[2, 2], [2, 2]].`,explanation:"If both coordinates agree, the future reward from that point is the same even if the shopper already earned different rewards.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first_price = 2
second_price = 2
budget = 4
Output = [[2, 2], [2, 2]]`}],r=[{args:[2,2,4],want:[[2,2],[2,2]]},{args:[2,3,4],want:[[2,2],[2,1]]}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
