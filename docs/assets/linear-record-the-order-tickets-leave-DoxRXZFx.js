const e="A positive number is an arriving ticket. A zero serves the oldest waiting ticket if one exists. Return the tickets actually served, in order.\n\n**Examples**\n\n```text\nevents = [8, 3, 0, 5, 0]\nOutput = [8, 3]\n```\n\n```text\nevents = [0, 7, 0, 0]\nOutput = [7]\n```",t=[{title:"Record the order tickets leave",intuition:"New tickets enter behind every ticket still waiting.",approach:"Append arrivals to a list. A front index points at the next ticket to serve.",hints:["After serving a ticket, which ticket becomes the front?"],code:`function solve(events) {
    const line = [];
    const served = [];
    let front = 0;
    for (const ticket of events) {
        if (ticket > 0) {
            line.push(ticket);
        } else if (front < line.length) {
            served.push(line[front]);
            front++;
        }
    }
    return served;
}`,pythonCode:`def solve(events):
    line = []
    served = []
    front = 0
    for ticket in events:
        if ticket > 0:
            line.append(ticket)
        elif front < len(line):
            served.append(line[front])
            front += 1
    return served`,englishPseudocode:{javascript:`FUNCTION record the order tickets leave
    Start with an empty line and an empty record of departures
    Place the front at the first ticket slot
    For each event:
        If someone arrives, add their ticket to the back
        Otherwise, if the front holds a waiting ticket:
            Record that ticket and advance the front
    Return the departures`,python:`FUNCTION record the order tickets leave
    Start with an empty line and an empty record of departures
    Place the front at the first ticket slot
    For each event:
        If someone arrives, add their ticket to the back
        Otherwise, if the front holds a waiting ticket:
            Record that ticket and advance the front
    Return the departures`},walkthrough:`1. Events [8, 3, 0, 5, 0].
2. Ticket 8 joins, then 3 joins behind 8.
3. The first service records 8 and leaves 3 in front.
4. Ticket 5 joins behind 3.
5. The second service records 3.
6. Return [8, 3].`,pythonWalkthrough:`1. Events [8, 3, 0, 5, 0].
2. Ticket 8 joins, then 3 joins behind 8.
3. The first service records 8 and leaves 3 in front.
4. Ticket 5 joins behind 3.
5. The second service records 3.
6. Return [8, 3].`,explanation:"Each service advances one position, so arrivals keep their relative order.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of events"},example:`events = [8, 3, 0, 5, 0]
Output = [8, 3]`}],n=[{args:[[8,3,0,5,0]],want:[8,3]},{args:[[0,7,0,0]],want:[7]},{args:[[]],want:[]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
