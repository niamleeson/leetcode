const e=`On [1, 4, 2, 6, 3, 7], allow up to two sales, one ticket per sale, with no fee or cooldown. Extend your one-share state with the number of tickets still available.

tickets is the nonnegative maximum number of sales. End with no stock and no obligation to use every ticket.

**Examples**

\`\`\`text
prices = [1, 4, 2, 6, 3, 7]
tickets = 2
Output = 9
\`\`\`

\`\`\`text
prices = [1, 4, 2, 6, 3, 7]
tickets = 1
Output = 6
\`\`\`

\`\`\`text
prices = [2, 5]
tickets = 0
Output = 0
\`\`\``,t=[{title:"Trade with two tickets",intuition:"A sale spends one ticket, so its continuation uses one fewer ticket. Buying and waiting preserve the allowance.",approach:"Keep future profits for each remaining sale count and spend one ticket only when selling.",hints:["Which action consumes a ticket?"],code:`function solve(prices, tickets) {
    let empty = Array(tickets + 1).fill(0);
    let hold = Array(tickets + 1).fill(-Infinity);
    for (let day = prices.length - 1; day >= 0; day--) {
        const nextEmpty = Array(tickets + 1).fill(0);
        const nextHold = Array(tickets + 1).fill(-Infinity);
        for (let k = 1; k <= tickets; k++) {
            nextEmpty[k] = Math.max(empty[k], hold[k] - prices[day]);
            nextHold[k] = Math.max(hold[k], prices[day] + empty[k - 1]);
        }
        empty = nextEmpty;
        hold = nextHold;
    }
    return empty[tickets];
}`,pythonCode:`def solve(prices, tickets):
    empty = [0] * (tickets + 1)
    hold = [float('-inf')] * (tickets + 1)
    for price in reversed(prices):
        nextEmpty = [0] * (tickets + 1)
        nextHold = [float('-inf')] * (tickets + 1)
        for k in range(1, tickets + 1):
            nextEmpty[k] = max(empty[k], hold[k] - price)
            nextHold[k] = max(hold[k], price + empty[k - 1])
        empty, hold = nextEmpty, nextHold
    return empty[tickets]`,englishPseudocode:{javascript:`FUNCTION trade with two tickets
    After trading ends, only finishing empty is valid
    Work through days from last to first:
        Without any tickets, an empty trader waits and a holding trader cannot finish
        For each positive ticket allowance:
            From empty, compare waiting with buying and retaining the allowance
            From holding, compare waiting with selling and spending one ticket
        Save today's answers for use by the preceding day
    Return the first day's empty answer with all tickets available`,python:`FUNCTION trade with two tickets
    After trading ends, only finishing empty is valid
    Work through days from last to first:
        Without any tickets, an empty trader waits and a holding trader cannot finish
        For each positive ticket allowance:
            From empty, compare waiting with buying and retaining the allowance
            From holding, compare waiting with selling and spending one ticket
        Save today's answers for use by the preceding day
    Return the first day's empty answer with all tickets available`},walkthrough:`For [1, 4, 2, 6, 3, 7], the following rows show empty profits with one and two tickets.
Price 7: [0, 0]. Price 3: buy before 7 → [4, 4].
Price 6: waiting empty keeps [4, 4]; holding with two tickets can sell at 6 and later earn 4.
Price 2: buy before 7 for one sale or buy before 6 then take the 3-to-7 trade → [5, 8].
Price 4: waiting keeps [5, 8]; selling a held share here could add 4 to the later one-ticket profit 5.
Price 1: one sale earns 6. Two sales can earn 8 by buying for 1, selling for 4, then buying for 2 and selling for 7. Buying for 1 before 6 and then using 3-to-7 earns 9. Return 9.`,pythonWalkthrough:`For [1, 4, 2, 6, 3, 7], the following rows show empty profits with one and two tickets.
Price 7: [0, 0]. Price 3: buy before 7 → [4, 4].
Price 6: waiting empty keeps [4, 4]; holding with two tickets can sell at 6 and later earn 4.
Price 2: buy before 7 for one sale or buy before 6 then take the 3-to-7 trade → [5, 8].
Price 4: waiting keeps [5, 8]; selling a held share here could add 4 to the later one-ticket profit 5.
Price 1: one sale earns 6. Two sales can earn 8 by buying for 1, selling for 4, then buying for 2 and selling for 7. Buying for 1 before 6 and then using 3-to-7 earns 9. Return 9.`,explanation:"Different sale allowances can make different first moves optimal at the same price.",timeComplexity:"O(N × K)",spaceComplexity:"O(K)",variables:{N:"number of prices",K:"number of sale tickets available"},example:`prices = [1, 4, 2, 6, 3, 7]
tickets = 2
Output = 9`}],n=[{args:[[1,4,2,6,3,7],2],want:9},{args:[[1,4,2,6,3,7],1],want:6},{args:[[2,5],0],want:0}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
