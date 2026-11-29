const t=`Given a list of meetings [start, end), return how many are active at time t. A meeting ending at t has freed its room.

**Examples**

\`\`\`text
meetings = [[1, 3], [2, 5], [3, 6]]
t = 3
Output = 2
\`\`\`

\`\`\`text
meetings = []
t = 1
Output = 0
\`\`\``,n=[{title:"Count meetings at one instant",intuition:"Different meetings need different rooms only while their times overlap.",approach:"Start with no occupied rooms. Return the occupied room count.",hints:["Compare t with both endpoints."],code:`function solve(meetings, t) {
    let busy = 0;
    for (const [start, end] of meetings) {
        if (start <= t && t < end) busy++;
    }
    return busy;
}`,pythonCode:`def solve(meetings, t):
    busy = 0
    for start, end in meetings:
        if start <= t < end:
            busy += 1
    return busy`,englishPseudocode:{javascript:`FUNCTION Count meetings at one instant
    Start with no occupied rooms.
    For each meeting that has started and has yet to end, count one room.
    Return the occupied room count.`,python:`FUNCTION Count meetings at one instant
    Start with no occupied rooms.
    For each meeting that has started and has yet to end, count one room.
    Return the occupied room count.`},walkthrough:`At time 3, [1, 3) has ended.
[2, 5) remains active and [3, 6) has just started. Two rooms are busy.`,pythonWalkthrough:`At time 3, [1, 3) has ended.
[2, 5) remains active and [3, 6) has just started. Two rooms are busy.`,explanation:"The largest simultaneous count over all start and end events is the minimum number of rooms.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of meetings."},example:`meetings = [[1, 3], [2, 5], [3, 6]]
t = 3
Output = 2`}],e=[{args:[[[1,3],[2,5],[3,6]],3],want:2},{args:[[],1],want:0}],o={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,o as default,t as descriptionMarkdown,n as solutions};
