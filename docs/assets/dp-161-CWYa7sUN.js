const e=`The final price is 4. Return the additional cash you can earn today if you already own one share, then if you own none. Finish without a share.

Return [holding, empty], measured as additional cash from now through the close.

**Examples**

\`\`\`text
price = 4
Output = [4, 0]
\`\`\`

\`\`\`text
price = 7
Output = [7, 0]
\`\`\``,n=[{title:"One day left",intuition:"The final holding must be empty. A share you already own can still be sold, while an empty trader has nothing to sell.",approach:"Work backward from the requirement to end empty-handed.",hints:["What can the empty trader sell on the final day?"],code:`function solve(price) {
    return [price, 0];
}`,pythonCode:`def solve(price):
    return [price, 0]`,englishPseudocode:{javascript:`FUNCTION one day left
    If you enter the final day holding a share, sell it for today’s price
    If you enter empty, stay empty
    Return the two future cash amounts in that order`,python:`FUNCTION one day left
    If you enter the final day holding a share, sell it for today’s price
    If you enter empty, stay empty
    Return the two future cash amounts in that order`},walkthrough:`The final price is 4.
Selling an already-owned share credits 4.
Starting empty credits 0.
Return [4, 0].`,pythonWalkthrough:`The final price is 4.
Selling an already-owned share credits 4.
Starting empty credits 0.
Return [4, 0].`,explanation:"On the last day, an unsold share can be converted to cash; buying a share has no remaining opportunity for a sale.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`price = 4
Output = [4, 0]`}],t=[{args:[4],want:[4,0]},{args:[7],want:[7,0]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
