const t=`With prices [2, 5], start empty. Find the best profit with zero sale tickets, then with one. Buying does not spend a ticket.

tickets is zero or one, for a two-day example. Return the maximum achievable profit.

**Examples**

\`\`\`text
buy = 2
sell = 5
tickets = 1
Output = 3
\`\`\`

\`\`\`text
buy = 2
sell = 5
tickets = 0
Output = 0
\`\`\`

\`\`\`text
buy = 5
sell = 2
tickets = 1
Output = 0
\`\`\``,e=[{title:"A sale uses a ticket",intuition:"A purchase only helps if a later sale is legal. On two days, one sale ticket is enough for the sole possible round trip.",approach:"Determine whether a completed sale fits the ticket allowance.",hints:["Can a trader with no sale tickets complete a profitable round trip?"],code:`function solve(buy, sell, tickets) {
    if (tickets === 0) return 0;
    return Math.max(0, sell - buy);
}`,pythonCode:`def solve(buy, sell, tickets):
    if tickets == 0:
        return 0
    return max(0, sell - buy)`,englishPseudocode:{javascript:`FUNCTION a sale uses a ticket
    If no sale ticket remains, finish without trading
    Otherwise compare the two-day trade with skipping it
    Return the better profit`,python:`FUNCTION a sale uses a ticket
    If no sale ticket remains, finish without trading
    Otherwise compare the two-day trade with skipping it
    Return the better profit`},walkthrough:`Buy price 2, sell price 5, one sale ticket.
Buy without using a ticket.
Sell for 5 with the ticket, earning 3.
Skipping earns 0.
Return 3.`,pythonWalkthrough:`Buy price 2, sell price 5, one sale ticket.
Buy without using a ticket.
Sell for 5 with the ticket, earning 3.
Skipping earns 0.
Return 3.`,explanation:"When there are no sale tickets, starting with cash and ending without a share leaves waiting as the profitable choice.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`buy = 2
sell = 5
tickets = 1
Output = 3`}],n=[{args:[2,5,1],want:3},{args:[2,5,0],want:0},{args:[5,2,1],want:0}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
