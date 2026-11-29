const e="Positive integers arrive in a line. Zero serves the oldest person if anyone is waiting. Implement the line with two stacks and return the served IDs.\n\n**Examples**\n\n```text\nevents = [5, 2, 0, 9, 0, 0]\nOutput = [5, 2, 9]\n```\n\n```text\nevents = [0]\nOutput = []\n```",n=[{title:"Serve first arrivals using two stacks",intuition:"Reversing the arrival stack produces oldest-first departures. Keeping the departure stack until empty avoids repeated reversals.",approach:"Push incoming IDs onto arrivals. On service, if departures is empty, move all arrivals into it. Pop a departure when available and record it. Return the served IDs.",hints:["What would happen if newer arrivals were transferred above an older departure?"],code:`function solve(events) {
    const arrivals = [];
    const departures = [];
    const served = [];
    for (const event of events) {
        if (event > 0) {
            arrivals.push(event);
        } else {
            if (departures.length === 0) {
                while (arrivals.length > 0) {
                    departures.push(arrivals.pop());
                }
            }
            if (departures.length > 0) {
                served.push(departures.pop());
            }
        }
    }
    return served;
}`,pythonCode:`def solve(events):
    arrivals, departures, served = [], [], []
    for event in events:
        if event > 0:
            arrivals.append(event)
        else:
            if len(departures) == 0:
                while len(arrivals) > 0:
                    departures.append(arrivals.pop())
            if len(departures) > 0:
                served.append(departures.pop())
    return served`,englishPseudocode:{javascript:`FUNCTION serve first arrivals using two stacks
    Push incoming IDs onto arrivals
    On service, if departures is empty, move all arrivals into it
    Pop a departure when available and record it
    Return the served IDs`,python:`FUNCTION serve first arrivals using two stacks
    Push incoming IDs onto arrivals
    On service, if departures is empty, move all arrivals into it
    Pop a departure when available and record it
    Return the served IDs`},walkthrough:`1. Events [5,2,0,9,0,0] first queue 5 and 2. Transfer both on service and pop 5.
2. Queue 9. The next service still pops 2 from departures. For the last service transfer and pop 9.
3. Return [5,2,9].`,pythonWalkthrough:`1. Events [5,2,0,9,0,0] first queue 5 and 2. Transfer both on service and pop 5.
2. Queue 9. The next service still pops 2 from departures. For the last service transfer and pop 9.
3. Return [5,2,9].`,explanation:"Each person is pushed to and popped from each stack at most once over the entire event stream.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of events, including the served IDs"},example:`events = [5, 2, 0, 9, 0, 0]
Output = [5, 2, 9]`}],r=[{args:[[5,2,0,9,0,0]],want:[5,2,9]},{args:[[0]],want:[]},{args:[[]],want:[]}],s={descriptionMarkdown:e,solutions:n,cases:r};export{r as cases,s as default,e as descriptionMarkdown,n as solutions};
