const e=`A scheduler stores one finish time for each allocated room, including rooms that are now idle. The times are supplied in increasing order. Schedule the new meeting [start, end) in the earliest free room if possible; otherwise allocate one more room. Return the new sorted finish times. Assume start < end.

**Examples**

\`\`\`text
ends = [2, 3]
start = 5
end = 7
Output = [3, 7]
\`\`\`

\`\`\`text
ends = [4, 8]
start = 3
end = 6
Output = [4, 6, 8]
\`\`\`

\`\`\`text
ends = []
start = 0
end = 2
Output = [2]
\`\`\``,t=[{title:"Change one allocated room’s finish time",intuition:"A reused room changes a single finish time. Other idle rooms still belong to the inventory.",approach:"Remove the earliest finish only when that room can host the new meeting. Insert the new finish and order the result.",hints:["At time 5, are rooms that finished at 2 and 3 still allocated?"],code:`function solve(ends, start, end) {
    const next = ends.slice();
    if (next.length > 0 && next[0] <= start) next.shift();
    next.push(end);
    next.sort((a, b) => a - b);
    return next;
}`,pythonCode:`def solve(ends, start, end):
    nextEnds = ends.copy()
    if nextEnds and nextEnds[0] <= start:
        nextEnds.pop(0)
    nextEnds.append(end)
    nextEnds.sort()
    return nextEnds`,englishPseudocode:{javascript:`FUNCTION Change one allocated room’s finish time
    Copy the current list of allocated finishes.
    If the earliest room is ready by the start, remove that room’s old finish.
    Add the new finish, put the times in order and return them.`,python:`FUNCTION Change one allocated room’s finish time
    Copy the current list of allocated finishes.
    If the earliest room is ready by the start, remove that room’s old finish.
    Add the new finish, put the times in order and return them.`},walkthrough:`Allocated rooms finish at [2, 3]. The new meeting is [5, 7).
The room that finished at 2 is free by 5, so remove that finish time. The other finish time, 3, stays.
Insert 7. Return [3, 7]; two rooms have been allocated even though just one is busy.`,pythonWalkthrough:`Allocated rooms finish at [2, 3]. The new meeting is [5, 7).
The room that finished at 2 is free by 5, so remove that finish time. The other finish time, 3, stays.
Insert 7. Return [3, 7]; two rooms have been allocated even though just one is busy.`,explanation:"The full scheduler keeps a minimum heap so an earliest finish can be replaced efficiently. Its size counts allocated rooms even after several have become free.",timeComplexity:"O(R log R) worst case using sorting",spaceComplexity:"O(R) including the returned list",variables:{R:"Number of allocated rooms after the meeting."},example:`ends = [2, 3]
start = 5
end = 7
Output = [3, 7]`}],n=[{args:[[2,3],5,7],want:[3,7]},{args:[[4,8],3,6],want:[4,6,8]},{args:[[],0,2],want:[2]}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
