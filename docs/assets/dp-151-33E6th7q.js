const t=`A first cut costs seven. You already know the two sides cost two and three to finish. Return the total of twelve.

The inputs are the first-cut price, the saved left cost and the saved right cost.

**Examples**

\`\`\`text
price = 7
left = 2
right = 3
Output = 12
\`\`\`

\`\`\`text
price = 5
left = 0
right = 0
Output = 5
\`\`\``,e=[{title:"Score a supplied split",intuition:"After the first cut, work on one side cannot change the other side’s cost. Both sides must be completed.",approach:"Add the first-cut price and the two known finishing costs.",hints:["Are both side costs already included in the initial price?"],code:`function solve(price, left, right) {
    return (price + left) + right;
}`,pythonCode:`def solve(price, left, right):
    return price + left + right`,englishPseudocode:{javascript:`FUNCTION price a supplied first cut
    Pay for cutting the original piece
    Add the cheapest known cost to finish each side
    Return the total`,python:`FUNCTION price a supplied first cut
    Pay for cutting the original piece
    Add the cheapest known cost to finish each side
    Return the total`},walkthrough:`1. Pay 7 for the first cut.
2. Finishing the left side adds 2, bringing the total to 9.
3. Finishing the right adds 3. Return 12.`,pythonWalkthrough:`1. Pay 7 for the first cut.
2. Finishing the left side adds 2, bringing the total to 9.
3. Finishing the right adds 3. Return 12.`,explanation:"No future cut crosses the boundary created by the first cut, so each side cost can be added exactly once.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`price = 7
left = 2
right = 3
Output = 12`}],n=[{args:[7,2,3],want:12},{args:[5,0,0],want:5}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
