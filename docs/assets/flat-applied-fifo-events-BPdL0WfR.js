const e="Tickets arrive as commands [ID]. A command [] calls the earliest waiting ticket, or returns null when nobody waits. Return the service results in call order.\n\n**Examples**\n\n```text\ncommands = [[], [7], [3], [], [9], []]\nOutput = [null, 7, 3]\n```\n\n```text\ncommands = []\nOutput = []\n```",t=[{title:"Replay arrivals and calls for service",intuition:"Arrivals join behind every ticket that is still waiting.",approach:"Begin with an empty waiting line. On arrival put the new ticket at the back. On a service call, remove and report the oldest waiting ticket, or report an empty line. Return the service results.",hints:["Arrivals join behind every ticket that is still waiting."],code:`function solve(commands) {
    const tickets = [];
    const out = [];
    let front = 0;
    for (const cmd of commands) {
        if (cmd.length) tickets.push(cmd[0]);
        else out.push(front < tickets.length ? tickets[front++] : null);
    }
    return out;
}`,pythonCode:`def solve(commands):
    from collections import deque
    waiting = deque()
    out = []
    for cmd in commands:
        if cmd:
            waiting.append(cmd[0])
        else:
            out.append(waiting.popleft() if waiting else None)
    return out`,englishPseudocode:{javascript:`FUNCTION Replay arrivals and calls for service
    Begin with an empty waiting line.
    On arrival put the new ticket at the back.
    On a service call, remove and report the oldest waiting ticket, or report an empty line.
    Return the service results.`,python:`FUNCTION Replay arrivals and calls for service
    Begin with an empty waiting line.
    On arrival put the new ticket at the back.
    On a service call, remove and report the oldest waiting ticket, or report an empty line.
    Return the service results.`},walkthrough:`1. The first call finds an empty queue.
2. After 7 and 3 arrive, call 7. After 9 arrives, call 3.
3. The service results are [null,7,3].`,pythonWalkthrough:`1. The first call finds an empty queue.
2. After 7 and 3 arrive, call 7. After 9 arrives, call 3.
3. The service results are [null,7,3].`,explanation:"Only a successful service removes a ticket. Keeping the front in arrival order ensures every service returns the earliest waiting ticket.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of commands"},example:`commands = [[], [7], [3], [], [9], []]
Output = [null, 7, 3]`}],n=[{args:[[[],[7],[3],[],[9],[]]],want:[null,7,3]},{args:[[]],want:[]},{args:[[[4],[0],[0],[0],[],[],[4],[],[]]],want:[4,0,0,0]},{args:[[[],[],[0],[4],[],[1],[2],[2],[]]],want:[null,null,0,4]}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
