const t="Tickets are integers from 0 through 99. Sort them by making two stable digit passes, ones first and tens second. Return the sorted tickets.\n\n**Examples**\n\n```text\ntickets = [21, 12, 11]\nOutput = [11, 12, 21]\n```\n\n```text\ntickets = [0, 20, 2, 2]\nOutput = [0, 2, 2, 20]\n```",e=[{title:"Sort two-digit tickets in two passes",intuition:"Inside each tens group, the first pass has already put the ones digits in order.",approach:"Group stably by the ones digit, then take that ordered result and group stably by tens. Treat missing tens digits as zero.",hints:["Why would doing the ones pass last change which digit takes priority?"],code:`function solve(tickets) {
    let row = tickets.slice();
    for (const place of [1, 10]) {
        const bins = Array.from({length: 10}, () => []);
        for (const ticket of row) {
            const digit = Math.floor(ticket / place) % 10;
            bins[digit].push(ticket);
        }
        row = bins.flat();
    }
    return row;
}`,pythonCode:`def solve(tickets):
    row = tickets.copy()
    for place in [1, 10]:
        bins = [[] for _ in range(10)]
        for ticket in row:
            digit = (ticket // place) % 10
            bins[digit].append(ticket)
        row = [ticket for group in bins for ticket in group]
    return row`,englishPseudocode:{javascript:`FUNCTION sort two-digit tickets in two passes
    Copy the tickets into a working row
    First for ones, then for tens:
        Prepare ten empty bins
        Put each ticket at the back of the bin for its current digit
        Read the bins in order to form the next working row
    Return the row after both passes`,python:`FUNCTION sort two-digit tickets in two passes
    Copy the tickets into a working row
    First for ones, then for tens:
        Prepare ten empty bins
        Put each ticket at the back of the bin for its current digit
        Read the bins in order to form the next working row
    Return the row after both passes`},walkthrough:`1. Start [21, 12, 11].
2. By ones, 21 and 11 go into bin 1 in that order, and 12 goes into bin 2.
3. Read [21, 11, 12].
4. By tens, 21 goes into bin 2 and 11 then 12 into bin 1.
5. Read [11, 12, 21].`,pythonWalkthrough:`1. Start [21, 12, 11].
2. By ones, 21 and 11 go into bin 1 in that order, and 12 goes into bin 2.
3. Read [21, 11, 12].
4. By tens, 21 goes into bin 2 and 11 then 12 into bin 1.
5. Read [11, 12, 21].`,explanation:"The tens pass preserves ones order among equal tens. Those two keys completely determine the order for numbers from zero through 99.",timeComplexity:"O(N + 10)",spaceComplexity:"O(N + 10)",variables:{N:"number of tickets; there are two fixed passes and ten bins"},example:`tickets = [21, 12, 11]
Output = [11, 12, 21]`}],n=[{args:[[21,12,11]],want:[11,12,21]},{args:[[0,20,2,2]],want:[0,2,2,20]},{args:[[]],want:[]}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
