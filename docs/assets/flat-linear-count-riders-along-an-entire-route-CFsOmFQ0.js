const t=`There are stops numbered from zero. Each trip [first, last] adds one rider starting at first and leaving at last, with first < last. Return the occupancy immediately after activity at each stop.

**Examples**

\`\`\`text
stops = 4
trips = [[0, 2], [1, 3]]
Output = [1, 2, 1, 0]
\`\`\`

\`\`\`text
stops = 0
trips = []
Output = []
\`\`\``,e=[{args:[4,[[0,2],[1,3]]],want:[1,2,1,0]},{args:[0,[]],want:[]}],n=[{title:"Count riders along an entire route",intuition:"A trip contributes one entry and one exit. A running count keeps the rider aboard between them.",approach:"Give every stop a zero change. For each trip. Starting with an empty bus, visit every stop. Return the occupancy at each stop.",hints:["If two riders swap at a stop, what is the net change?"],code:`function solve(stops, trips) {
    const changes = Array(stops).fill(0);
    for (const [first, last] of trips) {
        changes[first]++;
        changes[last]--;
    }
    let active = 0;
    return changes.map(change => {
        active += change;
        return active;
    });
}`,pythonCode:`def solve(stops, trips):
    changes = [0] * stops
    for first, last in trips:
        changes[first] += 1
        changes[last] -= 1
    active = 0
    out = []
    for change in changes:
        active += change
        out.append(active)
    return out`,englishPseudocode:{javascript:`FUNCTION count riders along an entire route
    Give every stop a zero change
    For each trip:
        Record its arrival at the first stop and departure at the last stop
    Starting with an empty bus, visit every stop:
        Apply its total change and record the new occupancy
    Return the occupancy at each stop`,python:`FUNCTION count riders along an entire route
    Give every stop a zero change
    For each trip:
        Record its arrival at the first stop and departure at the last stop
    Starting with an empty bus, visit every stop:
        Apply its total change and record the new occupancy
    Return the occupancy at each stop`},walkthrough:`1. For four stops and trips [0,2] and [1,3], the changes are [1,1,-1,-1].
2. After stop 0 there is one rider. After stop 1 there are two.
3. One rider exits at each remaining stop. Return [1,2,1,0].`,pythonWalkthrough:`1. For four stops and trips [0,2] and [1,3], the changes are [1,1,-1,-1].
2. After stop 0 there is one rider. After stop 1 there are two.
3. One rider exits at each remaining stop. Return [1,2,1,0].`,explanation:"Aggregating changes applies all starts and exits at the same stop before reporting the next segment’s occupancy.",timeComplexity:"O(S + T)",spaceComplexity:"O(S)",variables:{S:"number of stops",T:"number of trips"},example:`stops = 4
trips = [[0, 2], [1, 3]]
Output = [1, 2, 1, 0]`}],a={descriptionMarkdown:t,cases:e,solutions:n};export{e as cases,a as default,t as descriptionMarkdown,n as solutions};
