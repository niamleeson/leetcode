const e=`A booth has one seat and closes for one meal break. Each volunteer requests a shift [start, end) and must stay for the whole shift. Return the largest number of requests you can accept without overlapping the break or another accepted shift. Touching endpoints are allowed. Every interval has positive duration.

**Examples**

\`\`\`text
requests = [[1, 6], [2, 3], [3, 4], [4, 7]]
pause = [1, 2]
Output = 3
\`\`\`

\`\`\`text
requests = []
pause = [2, 4]
Output = 0
\`\`\`

\`\`\`text
requests = [[0, 3], [1, 2], [3, 5]]
pause = [1, 4]
Output = 0
\`\`\``,t=[{title:"Volunteer shifts at the booth",intuition:"A shift that touches the break boundary can still be worked. Among eligible conflicting shifts, an earlier finish leaves more time for later volunteers.",approach:"Process shifts by finish time, reject any that cross into the break, and accept a remaining shift whenever the booth is free at its start.",hints:["Which shifts are impossible even with no other volunteers present?"],code:`function solve(requests, pause) {
    const ordered = requests.slice().sort((a, b) => a[1] - b[1]);
    let free = -Infinity;
    let accepted = 0;
    for (const [start, end] of ordered) {
        if (start < pause[1] && end > pause[0]) continue;
        if (start >= free) {
            accepted++;
            free = end;
        }
    }
    return accepted;
}`,pythonCode:`def solve(requests, pause):
    ordered = sorted(requests, key=lambda shift: shift[1])
    free = float("-inf")
    accepted = 0
    for start, end in ordered:
        if start < pause[1] and end > pause[0]:
            continue
        if start >= free:
            accepted += 1
            free = end
    return accepted`,englishPseudocode:{javascript:`FUNCTION Volunteer shifts at the booth
    Read requests in order of finishing time.
    Begin with a free booth and zero accepted shifts.
    For each request:
        Skip a shift that overlaps the meal break.
        If the booth is free by the start, accept the shift and reserve the seat until it ends.
    Return the number accepted.`,python:`FUNCTION Volunteer shifts at the booth
    Read requests in order of finishing time.
    Begin with a free booth and zero accepted shifts.
    For each request:
        Skip a shift that overlaps the meal break.
        If the booth is free by the start, accept the shift and reserve the seat until it ends.
    Return the number accepted.`},walkthrough:`For requests [[1, 6], [2, 3], [3, 4], [4, 7]] and break [1, 2), consider [2, 3] first. It begins when the break ends, so accept it.
Accept [3, 4] at the shared boundary.
Skip [1, 6], which overlaps the break. Accept [4, 7].
Return 3.`,pythonWalkthrough:`For requests [[1, 6], [2, 3], [3, 4], [4, 7]] and break [1, 2), consider [2, 3] first. It begins when the break ends, so accept it.
Accept [3, 4] at the shared boundary.
Skip [1, 6], which overlaps the break. Accept [4, 7].
Return 3.`,explanation:"Removing shifts that intersect the break leaves a scheduling problem with equal-value requests. At each opening, exchanging a later-finishing compatible shift for the earliest-finishing one preserves every possible later booking.",timeComplexity:"O(N log N)",spaceComplexity:"O(N)",variables:{N:"Number of shift requests."},example:`requests = [[1, 6], [2, 3], [3, 4], [4, 7]]
pause = [1, 2]
Output = 3`}],n=[{args:[[[1,6],[2,3],[3,4],[4,7]],[1,2]],want:3},{args:[[],[2,4]],want:0},{args:[[[0,3],[1,2],[3,5]],[1,4]],want:0},{args:[[[1,2],[1,3],[3,4]],[2,3]],want:2}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
