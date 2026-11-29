const e="The list contains minimum arrival times from a broadcaster, with null for an unreachable vertex. Return the time by which everyone has received the message, or minus one if anyone is unreachable. The list is nonempty.\n\n**Examples**\n\n```text\narrivals = [0, 4, 2]\nOutput = 4\n```\n\n```text\narrivals = [0, null]\nOutput = -1\n```",t=[{title:"Read the last arrival time",intuition:"The broadcast is complete when the last reachable recipient receives it, provided everyone is reachable.",approach:"Inspect the arrival times for missing values and otherwise keep the largest time.",hints:["Would adding the arrival times describe a simultaneous broadcast?"],code:`function solve(arrivals) {
    let last = 0;
    for (const time of arrivals) {
        if (time === null) return -1;
        last = Math.max(last, time);
    }
    return last;
}`,pythonCode:`def solve(arrivals):
    last = 0
    for time in arrivals:
        if time is None:
            return -1
        last = max(last, time)
    return last`,englishPseudocode:{javascript:`FUNCTION read the last arrival time
    Start with zero elapsed time
    For every vertex:
        Return failure if its arrival time is missing
        Keep the latest arrival seen so far
    Return that latest arrival`,python:`FUNCTION read the last arrival time
    Start with zero elapsed time
    For every vertex:
        Return failure if its arrival time is missing
        Keep the latest arrival seen so far
    Return that latest arrival`},walkthrough:`Arrivals [0,4,2].
After each recipient the latest arrival is 0, 4, then 4.
All times are present, so return 4.`,pythonWalkthrough:`Arrivals [0,4,2].
After each recipient the latest arrival is 0, 4, then 4.
All times are present, so return 4.`,explanation:"Single-source shortest paths provide the arrival times used in this final check for Network Delay Time.",timeComplexity:"O(V)",spaceComplexity:"O(1)",variables:{V:"number of vertices"},example:`arrivals = [0, 4, 2]
Output = 4`}],a=[{args:[[0,4,2]],want:4},{args:[[0,null]],want:-1}],r={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,r as default,e as descriptionMarkdown,t as solutions};
