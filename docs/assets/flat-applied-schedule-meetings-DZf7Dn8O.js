const e="Each request [start, end) needs one room for its entire positive duration. Meetings may touch. Return the maximum number a single room can host.\n\n**Examples**\n\n```text\nmeetings = [[1, 5], [2, 4], [1, 2]]\nOutput = 2\n```\n\n```text\nmeetings = []\nOutput = 0\n```",t=[{title:"Keep the largest compatible meeting schedule",intuition:"A compatible request that finishes first leaves at least as much time for later requests.",approach:"Order requests by finishing time. Starting with a free room, inspect each request. If the room is free when it starts, accept it and reserve the room until its finish. Return the number accepted.",hints:["A compatible request that finishes first leaves at least as much time for later requests."],code:`function solve(meetings) {
    const sorted = [...meetings].sort((a, b) => a[1] - b[1]);
    let free = -Infinity;
    let count = 0;
    for (const [start, end] of sorted) {
        if (start >= free) {
            count++;
            free = end;
        }
    }
    return count;
}`,pythonCode:`def solve(meetings):
    free = float("-inf")
    count = 0
    for start, end in sorted(meetings, key=lambda meeting: meeting[1]):
        if start >= free:
            count += 1
            free = end
    return count`,englishPseudocode:{javascript:`FUNCTION Keep the largest compatible meeting schedule
    Order requests by finishing time.
    Starting with a free room, inspect each request.
        If the room is free when it starts, accept it and reserve the room until its finish.
    Return the number accepted.`,python:`FUNCTION Keep the largest compatible meeting schedule
    Order requests by finishing time.
    Starting with a free room, inspect each request.
        If the room is free when it starts, accept it and reserve the room until its finish.
    Return the number accepted.`},walkthrough:`1. In finish order the requests are [1,2], [2,4], [1,5].
2. Accept [1,2]. Its room is free at 2, so accept [2,4].
3. The long meeting begins before 4. Skip it and return 2.`,pythonWalkthrough:`1. In finish order the requests are [1,2], [2,4], [1,5].
2. Accept [1,2]. Its room is free at 2, so accept [2,4].
3. The long meeting begins before 4. Skip it and return 2.`,explanation:"Exchange the first scheduled meeting for the earliest finisher. All later meetings in that schedule still fit. Repeat after every acceptance.",timeComplexity:"O(N log N)",spaceComplexity:"O(N)",variables:{N:"number of requests"},example:`meetings = [[1, 5], [2, 4], [1, 2]]
Output = 2`}],n=[{args:[[[1,5],[2,4],[1,2]]],want:2},{args:[[]],want:0},{args:[[[1,6]]],want:1},{args:[[[0,6],[0,3],[0,7],[4,7],[0,3]]],want:2}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
