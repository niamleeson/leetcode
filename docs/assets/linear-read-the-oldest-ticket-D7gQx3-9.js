const t="The tickets are listed in arrival order. Return the ID of the next person to serve, or -1 if nobody is waiting. IDs are positive integers.\n\n**Examples**\n\n```text\ntickets = [8, 3, 5]\nOutput = 8\n```\n\n```text\ntickets = []\nOutput = -1\n```",e=[{title:"Read the oldest ticket",intuition:"The person who has waited longest stands at the front.",approach:"Check whether anyone is waiting, then read the first ticket.",hints:["Where is the earliest arrival?"],code:`function solve(tickets) {
    if (tickets.length === 0) return -1;
    return tickets[0];
}`,pythonCode:`def solve(tickets):
    if not tickets:
        return -1
    return tickets[0]`,englishPseudocode:{javascript:`FUNCTION read the oldest ticket
    If the line is empty:
        Report that nobody is waiting
    Return the ticket at the front`,python:`FUNCTION read the oldest ticket
    If the line is empty:
        Report that nobody is waiting
    Return the ticket at the front`},walkthrough:`1. The line is [8, 3, 5].
2. It has three customers.
3. Ticket 8 arrived before 3 and 5, so return 8.`,pythonWalkthrough:`1. The line is [8, 3, 5].
2. It has three customers.
3. Ticket 8 arrived before 3 and 5, so return 8.`,explanation:"A ticket number identifies a customer. Arrival order determines who goes first.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`tickets = [8, 3, 5]
Output = 8`}],n=[{args:[[8,3,5]],want:8},{args:[[]],want:-1},{args:[[1]],want:1}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
