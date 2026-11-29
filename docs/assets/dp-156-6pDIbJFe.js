const e=`The last balloon pays 6 coins. The already-solved intervals to its left and right pay 4 and 5 coins. Return the combined reward while the outside neighbors stay fixed.

The three inputs are the last burst payout and the best payouts from its left and right intervals.

**Examples**

\`\`\`text
last = 6
left = 4
right = 5
Output = 15
\`\`\`

\`\`\`text
last = 3
left = 0
right = 2
Output = 5
\`\`\``,t=[{title:"Combine two finished balloon intervals",intuition:"Choosing the last balloon keeps it in place as a boundary for both sides until each side has finished. Their rewards can be added independently.",approach:"Combine the saved left and right rewards before adding the reward from bursting their shared boundary balloon.",hints:["While working on either side, which balloon is still present as a boundary?"],code:`function solve(last, left, right) {
    return (left + right) + last;
}`,pythonCode:`def solve(last, left, right):
    return left + right + last`,englishPseudocode:{javascript:`FUNCTION score a known last-balloon choice
    Collect the best reward from each side while the chosen balloon stays put
    Add the final balloon’s own reward
    Return the total coins`,python:`FUNCTION score a known last-balloon choice
    Collect the best reward from each side while the chosen balloon stays put
    Add the final balloon’s own reward
    Return the total coins`},walkthrough:`1. The left interval earns 4 and the right earns 5 before the chosen balloon is burst.
2. The last burst earns 6 more.
3. Return 4+5+6 = 15.`,pythonWalkthrough:`1. The left interval earns 4 and the right earns 5 before the chosen balloon is burst.
2. The last burst earns 6 more.
3. Return 4+5+6 = 15.`,explanation:"Leaving the chosen balloon until last keeps the left and right interiors from changing each other’s boundary values.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`last = 6
left = 4
right = 5
Output = 15`}],n=[{args:[6,4,5],want:15},{args:[3,0,2],want:5}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
