const o=`Tomorrow's best additional cash is 4 when holding and 0 when empty. Today's price is 3. For each starting situation, choose between waiting and the one legal trade.

holdTomorrow and emptyTomorrow are given future cash amounts for the two possible starting positions tomorrow. Return [holding today, empty today].

**Examples**

\`\`\`text
price = 3
holdTomorrow = 4
emptyTomorrow = 0
Output = [4, 1]
\`\`\`

\`\`\`text
price = 6
holdTomorrow = 4
emptyTomorrow = 1
Output = [7, 1]
\`\`\``,e=[{title:"One more trading day",intuition:"A transaction changes which of tomorrow’s two answers applies. Waiting preserves today’s holding status.",approach:"For each starting state, compare waiting with trading at today’s price using tomorrow’s supplied answers.",hints:["Which future state follows a sale?"],code:`function solve(price, holdTomorrow, emptyTomorrow) {
    const hold = Math.max(holdTomorrow, price + emptyTomorrow);
    const empty = Math.max(emptyTomorrow, holdTomorrow - price);
    return [hold, empty];
}`,pythonCode:`def solve(price, holdTomorrow, emptyTomorrow):
    hold = max(holdTomorrow, price + emptyTomorrow)
    empty = max(emptyTomorrow, holdTomorrow - price)
    return [hold, empty]`,englishPseudocode:{javascript:`FUNCTION one more trading day
    When starting with a share, choose between keeping it and selling it to enter tomorrow empty
    When starting empty, choose between waiting and paying for a share to carry into tomorrow
    Return the holding answer followed by the empty answer`,python:`FUNCTION one more trading day
    When starting with a share, choose between keeping it and selling it to enter tomorrow empty
    When starting empty, choose between waiting and paying for a share to carry into tomorrow
    Return the holding answer followed by the empty answer`},walkthrough:`Price 3, tomorrow [4, 0].
With a share, waiting gives 4 and selling gives 3, so keep 4.
Empty, waiting gives 0 and buying gives 4 − 3 = 1.
Return [4, 1].`,pythonWalkthrough:`Price 3, tomorrow [4, 0].
With a share, waiting gives 4 and selling gives 3, so keep 4.
Empty, waiting gives 0 and buying gives 4 − 3 = 1.
Return [4, 1].`,explanation:"Buying subtracts today’s price and leaves tomorrow holding. Selling adds the price and leaves tomorrow empty.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`price = 3
holdTomorrow = 4
emptyTomorrow = 0
Output = [4, 1]`}],t=[{args:[3,4,0],want:[4,1]},{args:[6,4,1],want:[7,1]}],n={descriptionMarkdown:o,solutions:e,cases:t};export{t as cases,n as default,o as descriptionMarkdown,e as solutions};
