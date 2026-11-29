const n=`Each call is [time, argument]. Times are strictly increasing nonnegative integers, and any JSON value is a valid argument. The first call when idle runs immediately. During a cooldown, keep the latest call. At the boundary, run the waiting call and begin a new cooldown, or go idle if nobody is waiting. Process a boundary before an arrival at the same time. Return [execution time, argument] for every execution, including a final waiting call. period is a positive integer.

**Examples**

\`\`\`text
calls = [[0, 4], [1, 5], [2, null], [3, 0]]
period = 3
Output = [[0, 4], [3, null], [6, 0]]
\`\`\`

\`\`\`text
calls = []
period = 3
Output = []
\`\`\``,e=[{title:"Replay a leading and trailing throttle",intuition:"A throttle keeps a fixed boundary after a firing. A busy interval can produce at most one trailing callback.",hints:["If a saved argument fires just before an arrival, which cooldown does the arrival belong to?"],approach:"Keep the next boundary and the complete pending call. At each arrival, process any preceding boundary before deciding whether the new call runs or waits.",code:`function solve(calls, period) {
    const fired = [];
    let due = null;
    let pending = null;
    for (const call of calls) {
        const [time, argument] = call;
        if (due !== null && due <= time && pending !== null) {
            fired.push([due, pending[1]]);
            due += period;
            pending = null;
        }
        if (due === null || due <= time) {
            fired.push([time, argument]);
            due = time + period;
        } else {
            pending = call;
        }
    }
    if (pending !== null) fired.push([due, pending[1]]);
    return fired;
}`,pythonCode:`def solve(calls, period):
    fired = []
    due = pending = None
    for call in calls:
        time, argument = call
        if due is not None and due <= time and pending is not None:
            fired.append([due, pending[1]])
            due += period
            pending = None
        if due is None or due <= time:
            fired.append([time, argument])
            due = time + period
        else:
            pending = call
    if pending is not None:
        fired.append([due, pending[1]])
    return fired`,walkthrough:`1. At time 0, run the call with 4 immediately. The first cooldown ends at 3.
2. At time 1, keep [1, 5]. At time 2, replace it with [2, null].
3. At time 3, the boundary comes first. Run the waiting call with its null argument and begin a new cooldown ending at 6.
4. The incoming call [3, 0] must now wait. At time 6 run it with 0. The executions are [[0, 4], [3, null], [6, 0]].`,pythonWalkthrough:`1. At time 0, run the call with 4 immediately. The first cooldown ends at 3.
2. At time 1, keep [1, 5]. At time 2, replace it with [2, null].
3. At time 3, the boundary comes first. Run the waiting call with its null argument and begin a new cooldown ending at 6.
4. The incoming call [3, 0] must now wait. At time 6 run it with 0. The executions are [[0, 4], [3, null], [6, 0]].`,explanation:"At most one call is waiting. Saving its record distinguishes a pending call carrying null from an empty waiting slot. After the waiting call fires, an empty cooldown can expire without producing another execution.",timeComplexity:"O(N)",spaceComplexity:"O(N) including output, O(1) extra",variables:{N:"number of arriving calls"},englishPseudocode:{javascript:`FUNCTION replay a leading and trailing throttle
    For each arriving call:
        If the cooldown has ended and a call was waiting, run that call at its boundary, open the next cooldown, and empty the waiting slot.
        If the throttle is idle now, run the arriving call and schedule a new boundary.
        Otherwise replace the waiting record with this entire call.
    At the end, run any remaining waiting call at its boundary.
    Return all executions in order.`,python:`FUNCTION replay a leading and trailing throttle
    For each arriving call:
        If the cooldown has ended and a call was waiting, run that call at its boundary, open the next cooldown, and empty the waiting slot.
        If the throttle is idle now, run the arriving call and schedule a new boundary.
        Otherwise replace the waiting record with this entire call.
    At the end, run any remaining waiting call at its boundary.
    Return all executions in order.`},example:`calls = [[0, 4], [1, 5], [2, null], [3, 0]]
period = 3
Output = [[0, 4], [3, null], [6, 0]]`}],t=[{args:[[[0,4],[1,5],[2,null],[3,0]],3],want:[[0,4],[3,null],[6,0]]},{args:[[],3],want:[]},{args:[[[0,4],[1,null]],3],want:[[0,4],[3,null]]},{args:[[[0,null],[1,!1],[2,[]],[9,{}]],4],want:[[0,null],[4,[]],[9,{}]]},{args:[[[0,0],[1,2],[3,4]],3],want:[[0,0],[3,2],[6,4]]}],i={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,i as default,n as descriptionMarkdown,e as solutions};
