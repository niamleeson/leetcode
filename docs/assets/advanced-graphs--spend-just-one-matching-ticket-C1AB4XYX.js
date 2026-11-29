const t=`Tickets are [from,to] pairs. Remove the first ticket from airport a to airport b and return the others in input order. Leave the list intact if no ticket matches.

**Examples**

\`\`\`text
tickets = [["A", "B"], ["A", "B"], ["B", "A"]]
a = "A"
b = "B"
Output = [["A", "B"], ["B", "A"]]
\`\`\`

\`\`\`text
tickets = [["B", "A"]]
a = "A"
b = "B"
Output = [["B", "A"]]
\`\`\``,e=[{title:"Spend just one matching ticket",intuition:"Identical airport pairs can represent separate tickets. A single traversal spends just one occurrence.",approach:"Remember whether the requested occurrence has already been removed.",hints:["Does spending one copy of a ticket spend an identical second copy?"],code:`function solve(tickets, a, b) {
    const kept = [];
    let spent = false;
    for (const ticket of tickets) {
        if (!spent && ticket[0] === a && ticket[1] === b) {
            spent = true;
        } else {
            kept.push(ticket);
        }
    }
    return kept;
}`,pythonCode:`def solve(tickets, a, b):
    kept = []
    spent = False
    for ticket in tickets:
        if not spent and ticket == [a, b]:
            spent = True
        else:
            kept.append(ticket)
    return kept`,englishPseudocode:{javascript:`FUNCTION spend just one matching ticket
    Begin with all tickets unspent
    For each ticket in input order:
        Spend it if it is the first matching ticket
        Otherwise keep it
    Return the kept tickets`,python:`FUNCTION spend just one matching ticket
    Begin with all tickets unspent
    For each ticket in input order:
        Spend it if it is the first matching ticket
        Otherwise keep it
    Return the kept tickets`},walkthrough:`Tickets [[A,B],[A,B],[B,A]], spend A to B.
Remove the first pair.
Keep the duplicate and the return ticket.
Return [[A,B],[B,A]].`,pythonWalkthrough:`Tickets [[A,B],[A,B],[B,A]], spend A to B.
Remove the first pair.
Keep the duplicate and the return ticket.
Return [[A,B],[B,A]].`,explanation:"Keeping a set of airport pairs would discard duplicate tickets. A list of outgoing destinations retains every occurrence.",timeComplexity:"O(E)",spaceComplexity:"O(E)",variables:{E:"number of tickets"},example:`tickets = [["A", "B"], ["A", "B"], ["B", "A"]]
a = "A"
b = "B"
Output = [["A", "B"], ["B", "A"]]`}],n=[{args:[[["A","B"],["A","B"],["B","A"]],"A","B"],want:[["A","B"],["B","A"]]},{args:[[["B","A"]],"A","B"],want:[["B","A"]]}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
