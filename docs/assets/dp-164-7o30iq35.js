const e=`One paid share produces a sale receipt of 5 with a fee of 1. Return the amount credited by this sale before accounting for the purchase price.

receipt is the gross sale price. fee is paid once on selling.

**Examples**

\`\`\`text
receipt = 5
fee = 1
Output = 4
\`\`\`

\`\`\`text
receipt = 7
fee = 0
Output = 7
\`\`\``,t=[{title:"Distinguish a fee from the purchase price",intuition:"The sale credits its price after the exchange takes its fee. Earlier purchases are already paid for.",approach:"Reduce this sale’s receipt by its fee.",hints:["The sale receipt already gives the gross proceeds."],code:`function solve(receipt, fee) {
    return receipt - fee;
}`,pythonCode:`def solve(receipt, fee):
    return receipt - fee;`,englishPseudocode:{javascript:`FUNCTION distinguish a fee from the purchase price
    Take the amount received for this sale
    Deduct the sale fee once
    Return the credited cash`,python:`FUNCTION distinguish a fee from the purchase price
    Take the amount received for this sale
    Deduct the sale fee once
    Return the credited cash`},walkthrough:`Selling credits 5 before fees.
Deduct 1 and receive 4.
Return 4.`,pythonWalkthrough:`Selling credits 5 before fees.
Deduct 1 and receive 4.
Return 4.`,explanation:"Paying a fee changes the money collected on this action.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`receipt = 5
fee = 1
Output = 4`}],n=[{args:[5,1],want:4},{args:[7,0],want:7}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
