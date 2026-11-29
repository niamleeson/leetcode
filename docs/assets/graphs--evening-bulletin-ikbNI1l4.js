const n=`A line of stations is represented by an array: 0 is open, 1 already has the bulletin, and −1 is closed. In each minute every informed station can inform its immediate open neighbors. Return the minute the station at target receives the bulletin, or −1 if it never does.

**Examples**

\`\`\`text
stations = [1, 0, -1, 0, 0, 1]
target = 3
Output = 2
\`\`\`

\`\`\`text
stations = [1, -1, 0]
target = 2
Output = -1
\`\`\`

\`\`\`text
stations = [1]
target = 0
Output = 0
\`\`\``,e=[{title:"Evening bulletin",intuition:"Messages from all initial stations travel at the same rate. A closed position blocks both directions, while the earliest message to an open position fixes its delivery time.",approach:"Seed the queue with every initial station and record time zero. Extend only to open, uninformed neighbors using the sending station’s time plus one.",hints:["Which stations should already be waiting before the first minute begins?"],code:`function solve(stations, target) {
    const pending = [];
    const times = Array(stations.length).fill(-1);
    for (let i = 0; i < stations.length; i++) {
        if (stations[i] === 1) {
            pending.push(i);
            times[i] = 0;
        }
    }
    let head = 0;
    while (head < pending.length) {
        const u = pending[head];
        head += 1;
        for (const v of [u - 1, u + 1]) {
            if (v < 0 || v >= stations.length) {
                continue;
            }
            if (stations[v] === -1 || times[v] !== -1) {
                continue;
            }
            times[v] = times[u] + 1;
            pending.push(v);
        }
    }
    return times[target];
}`,pythonCode:`def solve(stations, target):
    pending = []
    times = [-1] * len(stations)
    for i in range(len(stations)):
        if stations[i] == 1:
            pending.append(i)
            times[i] = 0
    head = 0
    while head < len(pending):
        u = pending[head]
        head += 1
        for v in [u - 1, u + 1]:
            if v < 0 or v >= len(stations):
                continue
            if stations[v] == -1 or times[v] != -1:
                continue
            times[v] = times[u] + 1
            pending.append(v)
    return times[target]`,englishPseudocode:{javascript:`FUNCTION evening bulletin
    Mark every initial holder informed at minute zero and queue them together
    While an informed station is waiting:
        Take the oldest station and inspect both adjacent positions
        Skip any position outside the line, closed, or already informed
        Record the next minute at each newly informed position and queue it
    Return the target’s recorded minute, including minus one if it remained uninformed`,python:`FUNCTION evening bulletin
    Mark every initial holder informed at minute zero and queue them together
    While an informed station is waiting:
        Take the oldest station and inspect both adjacent positions
        Skip any position outside the line, closed, or already informed
        Record the next minute at each newly informed position and queue it
    Return the target’s recorded minute, including minus one if it remained uninformed`},walkthrough:`Stations are [1,0,−1,0,0,1], target 3. Queue 0 and 5 at minute 0.
From 0, inform 1 at minute 1. From 5, inform 4 at minute 1.
From 1 the closed station 2 blocks travel. From 4, inform 3 at minute 2.
Station 3 cannot cross 2 and has no uninformed neighbor. Return 2.`,pythonWalkthrough:`Stations are [1,0,−1,0,0,1], target 3. Queue 0 and 5 at minute 0.
From 0, inform 1 at minute 1. From 5, inform 4 at minute 1.
From 1 the closed station 2 blocks travel. From 4, inform 3 at minute 2.
Station 3 cannot cross 2 and has no uninformed neighbor. Return 2.`,explanation:"FIFO order processes all deliveries at one distance before any at the next, so the first delivery recorded at a station is the earliest possible.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of stations."},example:`stations = [1, 0, -1, 0, 0, 1]
target = 3
Output = 2`}],t=[{args:[[1,0,-1,0,0,1],3],want:2},{args:[[1,-1,0],2],want:-1},{args:[[1],0],want:0}],i={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,i as default,n as descriptionMarkdown,e as solutions};
