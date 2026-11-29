const e="Meetings occupy half-open intervals [start, end) of positive duration. Return the maximum number running at the same time.\n\n**Examples**\n\n```text\nmeetings = [[1, 3], [2, 4], [3, 5]]\nOutput = 2\n```\n\n```text\nmeetings = []\nOutput = 0\n```",t=[{title:"Find the busiest moment from endpoint events",intuition:"A half-open meeting releases its room at its end time.",approach:"Record an arrival and a departure for each meeting. Order the events by time, with departures first at a tie. Walk through the events. Adjust the occupied room count and remember its highest value. Return the highest count.",hints:["A half-open meeting releases its room at its end time."],code:`function solve(meetings) {
    const events = [];
    for (const [start, end] of meetings) events.push([start, 1], [end, -1]);
    events.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    let active = 0;
    let peak = 0;
    for (const [, delta] of events) {
        active += delta;
        peak = Math.max(peak, active);
    }
    return peak;
}`,pythonCode:`def solve(meetings):
    events = []
    for start, end in meetings:
        events.extend([(start, 1), (end, -1)])
    active = peak = 0
    for time, change in sorted(events):
        active += change
        peak = max(peak, active)
    return peak`,englishPseudocode:{javascript:`FUNCTION Find the busiest moment from endpoint events
    Record an arrival and a departure for each meeting.
    Order the events by time, with departures first at a tie.
    Walk through the events.
        Adjust the occupied room count and remember its highest value.
    Return the highest count.`,python:`FUNCTION Find the busiest moment from endpoint events
    Record an arrival and a departure for each meeting.
    Order the events by time, with departures first at a tie.
    Walk through the events.
        Adjust the occupied room count and remember its highest value.
    Return the highest count.`},walkthrough:`1. At time 1, one meeting starts. At 2 another starts, bringing occupancy to 2.
2. At 3, release one before starting its replacement. Occupancy returns to 2.
3. At 4 and 5 the remaining meetings finish. The peak was 2.`,pythonWalkthrough:`1. At time 1, one meeting starts. At 2 another starts, bringing occupancy to 2.
2. At 3, release one before starting its replacement. Occupancy returns to 2.
3. At 4 and 5 the remaining meetings finish. The peak was 2.`,explanation:"Occupancy changes only at an endpoint. Processing departures first avoids counting an ended meeting against a new one.",timeComplexity:"O(N log N)",spaceComplexity:"O(N)",variables:{N:"number of meetings"},example:`meetings = [[1, 3], [2, 4], [3, 5]]
Output = 2`}],n=[{args:[[[1,3],[2,4],[3,5]]],want:2},{args:[[]],want:0},{args:[[[3,7],[3,5],[1,2],[1,2],[4,5]]],want:3},{args:[[[1,7],[2,3],[0,1],[1,6]]],want:3}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
