const e=`Ticket IDs are integers from 0 to 99. place is 1 or 10. Return all IDs ordered by the selected digit. Keep tickets having the same digit in their original order.

**Examples**

\`\`\`text
tickets = [21, 11, 30]
place = 1
Output = [30, 21, 11]
\`\`\`

\`\`\`text
tickets = [3, 21, 13]
place = 10
Output = [3, 13, 21]
\`\`\``,t=[{title:"Group tickets by one decimal place",intuition:"A stable digit pass groups tickets into ten queues and preserves the arrival order in each queue.",approach:"Append each ID to its digit bin. Read bins from zero through nine.",hints:["Why should a new ticket join the back of its bin?"],code:`function solve(tickets, place) {
    const bins = Array.from({length: 10}, () => []);
    for (const id of tickets) {
        const digit = Math.floor(id / place) % 10;
        bins[digit].push(id);
    }
    return bins.flat();
}`,pythonCode:`def solve(tickets, place):
    bins = [[] for _ in range(10)]
    for ticket in tickets:
        digit = (ticket // place) % 10
        bins[digit].append(ticket)
    return [ticket for group in bins for ticket in group]`,englishPseudocode:{javascript:`FUNCTION group tickets by one decimal place
    Prepare ten empty bins
    For each ticket in arrival order:
        Read its selected digit and append the ticket to that bin
    Collect the bins in digit order and return the tickets`,python:`FUNCTION group tickets by one decimal place
    Prepare ten empty bins
    For each ticket in arrival order:
        Read its selected digit and append the ticket to that bin
    Collect the bins in digit order and return the tickets`},walkthrough:`1. Group [21, 11, 30] by ones.
2. Put 21 in bin 1, then 11 behind it.
3. Put 30 in bin 0.
4. Read bin 0 before bin 1, giving [30, 21, 11].`,pythonWalkthrough:`1. Group [21, 11, 30] by ones.
2. Put 21 in bin 1, then 11 behind it.
3. Put 30 in bin 0.
4. Read bin 0 before bin 1, giving [30, 21, 11].`,explanation:"Stable grouping preserves the order established by earlier digit passes in radix sorting.",timeComplexity:"O(N + 10)",spaceComplexity:"O(N + 10)",variables:{N:"number of tickets; there are always ten bins"},example:`tickets = [21, 11, 30]
place = 1
Output = [30, 21, 11]`}],n=[{args:[[21,11,30],1],want:[30,21,11]},{args:[[3,21,13],10],want:[3,13,21]},{args:[[],1],want:[]}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
