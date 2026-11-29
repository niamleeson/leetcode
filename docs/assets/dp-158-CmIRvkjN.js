const e=`Buy at 2 and sell at 5 on the next day. Return the profit after paying back the purchase price.

paid and receipt are the prices for one completed trade. A loss produces a negative profit.

**Examples**

\`\`\`text
paid = 2
receipt = 5
Output = 3
\`\`\`

\`\`\`text
paid = 5
receipt = 2
Output = -3
\`\`\``,t=[{title:"One possible sale",intuition:"Only the money left after recovering the cost of the share is profit.",approach:"Subtract the price paid from the later receipt.",hints:["What amount would merely recover the purchase?"],code:`function solve(paid, receipt) {
    return receipt - paid;
}`,pythonCode:`def solve(paid, receipt):
    return receipt - paid`,englishPseudocode:{javascript:`FUNCTION one possible sale
    Subtract what the share cost from what its sale brings in
    Return the difference, including any loss`,python:`FUNCTION one possible sale
    Subtract what the share cost from what its sale brings in
    Return the difference, including any loss`},walkthrough:`Pay 2 for the share.
Sell it for 5.
Of those 5, recover the 2 spent and keep 3.
Return 3.`,pythonWalkthrough:`Pay 2 for the share.
Sell it for 5.
Of those 5, recover the 2 spent and keep 3.
Return 3.`,explanation:"A positive difference is profit and a negative one is a loss on this completed trade.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`paid = 2
receipt = 5
Output = 3`}],n=[{args:[2,5],want:3},{args:[5,2],want:-3}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
