const a=`On [1, 3, 1, 3], assume you sold on day two. List what you can do on day three and when you can buy again.

Use one-based day numbers. Return [allowed actions on the next day, first eligible buying day].

**Examples**

\`\`\`text
saleDay = 2
Output = [["wait"], 4]
\`\`\`

\`\`\`text
saleDay = 5
Output = [["wait"], 7]
\`\`\``,t=[{title:"Wait one day after selling",intuition:"The day immediately after a sale must be spent waiting. Counting one more day reaches the next eligible buying day.",approach:"Mark the day after the sale as a forced wait and find the next permitted buy day.",hints:["Count one complete waiting day before buying again."],code:`function solve(saleDay) {
    return [["wait"], saleDay + 2];
}`,pythonCode:`def solve(saleDay):
    return [["wait"], saleDay + 2]`,englishPseudocode:{javascript:`FUNCTION wait one day after selling
    List waiting as the sole action on the day after the sale
    Return that action list and the day immediately after the cooldown`,python:`FUNCTION wait one day after selling
    List waiting as the sole action on the day after the sale
    Return that action list and the day immediately after the cooldown`},walkthrough:`Number the days starting at 1.
Sell on day 2.
On day 3 the only legal action is wait.
The earliest new purchase is day 4.
Return [["wait"], 4].`,pythonWalkthrough:`Number the days starting at 1.
Sell on day 2.
On day 3 the only legal action is wait.
The earliest new purchase is day 4.
Return [["wait"], 4].`,explanation:"Selling and resting can both leave you without stock, but only the sale triggers a cooldown.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`saleDay = 2
Output = [["wait"], 4]`}],e=[{args:[2],want:[["wait"],4]},{args:[5],want:[["wait"],7]}],n={descriptionMarkdown:a,solutions:t,cases:e};export{e as cases,n as default,a as descriptionMarkdown,t as solutions};
