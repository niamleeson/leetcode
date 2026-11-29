const e=`Given two consecutive daily prices, return the profit available from buying on the first day and selling on the second. You may skip the trade.

**Examples**

\`\`\`text
before = 3
after = 8
Output = 5
\`\`\`

\`\`\`text
before = 8
after = 3
Output = 0
\`\`\``,n=[{title:"Bank one uphill price move",intuition:"An adjacent rise contributes its size to a run of profitable trades.",approach:"Find the change in price over this day. Return that profit.",hints:["What does skipping earn?"],code:`function solve(before, after) {
    return Math.max(0, after - before);
}`,pythonCode:`def solve(before, after):
    return max(0, after - before)`,englishPseudocode:{javascript:`FUNCTION bank one uphill price move
    Find the change in price over this day
    If it is a gain, keep it; otherwise keep zero
    Return that profit`,python:`FUNCTION bank one uphill price move
    Find the change in price over this day
    If it is a gain, keep it; otherwise keep zero
    Return that profit`},walkthrough:`The price rises from 3 to 8.
The gain is 5, greater than skipping for zero.
Return 5.`,pythonWalkthrough:`The price rises from 3 to 8.
The gain is 5, greater than skipping for zero.
Return 5.`,explanation:"On consecutive rising days the adjacent gains add to exactly the gain from holding across the whole run.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`before = 3
after = 8
Output = 5`}],t=[{args:[3,8],want:5},{args:[8,3],want:0}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
