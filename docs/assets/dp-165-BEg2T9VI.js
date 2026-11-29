const e=`A share bought at 2 sells at 5. Return the profit when selling costs 1. Identify the one action whose payoff changed.

buy, sell, and fee are dollar amounts for one completed round trip.

**Examples**

\`\`\`text
buy = 2
sell = 5
fee = 1
Output = 2
\`\`\`

\`\`\`text
buy = 6
sell = 5
fee = 1
Output = -2
\`\`\``,t=[{title:"Charge one sale fee",intuition:"Start with the net sale credit, then recover the money spent buying the share.",approach:"Deduct the fee from the sale receipt and compare the net result with the original purchase cost.",hints:["At what single moment is the fee deducted?"],code:`function solve(buy, sell, fee) {
    return sell - fee - buy;
}`,pythonCode:`def solve(buy, sell, fee):
    return sell - fee - buy`,englishPseudocode:{javascript:`FUNCTION charge one sale fee
    Take the selling price after the fee
    Deduct the original purchase price
    Return the net profit from this completed trade`,python:`FUNCTION charge one sale fee
    Take the selling price after the fee
    Deduct the original purchase price
    Return the net profit from this completed trade`},walkthrough:`Sell at 5 and pay fee 1, leaving 4.
Recover the 2 used to buy the share.
Return 2.`,pythonWalkthrough:`Sell at 5 and pay fee 1, leaving 4.
Recover the 2 used to buy the share.
Return 2.`,explanation:"The fee belongs to the sale once. Charging it again when buying would understate the profit.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`buy = 2
sell = 5
fee = 1
Output = 2`}],n=[{args:[2,5,1],want:2},{args:[6,5,1],want:-2}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
