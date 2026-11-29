const t=`An elevator has two ways to have served the same requests. It may stand on left at tLeft, or right at tRight. One request at dest opens at opens. Return the earliest completion time for this next request across both prior states. Floors and times are nonnegative integers.

**Examples**

\`\`\`text
left = 1
tLeft = 3
right = 7
tRight = 5
dest = 6
opens = 2
Output = 6
\`\`\`

\`\`\`text
left = 1
tLeft = 1
right = 7
tRight = 1
dest = 4
opens = 10
Output = 10
\`\`\``,e=[{title:"Merge two endpoint states into one arrival",intuition:"The current floor matters even when the same requests have been completed. The better prior state is the one that can actually finish the new request sooner.",hints:["Can the state that was ready later still reach the destination first?"],approach:"Price one trip from each endpoint, including waiting, and keep the earlier completion.",explanation:"After both histories reach the same floor with the same served requests, the later arrival can be discarded.",code:`function solve(left, tLeft, right, tRight, dest, opens) {
    const fromLeft = Math.max(tLeft + Math.abs(left - dest), opens);
    const fromRight = Math.max(tRight + Math.abs(right - dest), opens);
    return Math.min(fromLeft, fromRight);
}`,pythonCode:`def solve(left, tLeft, right, tRight, dest, opens):
    from_left = max(tLeft + abs(left - dest), opens)
    from_right = max(tRight + abs(right - dest), opens)
    return min(from_left, from_right)`,englishPseudocode:{javascript:`FUNCTION merge two endpoint states into one arrival
    Find the completion time when starting from the left endpoint.
    Find the completion time when starting from the right endpoint.
    Return the earlier of these two feasible times.`,python:`FUNCTION merge two endpoint states into one arrival
    Find the completion time when starting from the left endpoint.
    Find the completion time when starting from the right endpoint.
    Return the earlier of these two feasible times.`},walkthrough:`Starting at floor 1 at time 3 reaches 6 at time 8.
Starting at floor 7 at time 5 reaches 6 at time 6.
The request opened at 2, so neither route waits. Return 6.`,pythonWalkthrough:`Starting at floor 1 at time 3 reaches 6 at time 8.
Starting at floor 7 at time 5 reaches 6 at time 6.
The request opened at 2, so neither route waits. Return 6.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = 1
tLeft = 3
right = 7
tRight = 5
dest = 6
opens = 2
Output = 6`}],n=[{args:[1,3,7,5,6,2],want:6},{args:[1,1,7,1,4,10],want:10},{args:[2,4,3,5,0,0],want:6}],r={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,r as default,t as descriptionMarkdown,e as solutions};
