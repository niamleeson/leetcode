const e=`Given the earliest end time among occupied rooms and the next meeting’s start, return how many new rooms must be opened for this meeting, zero or one.

**Examples**

\`\`\`text
earliestEnd = 4
start = 4
Output = 0
\`\`\`

\`\`\`text
earliestEnd = 4
start = 3
Output = 1
\`\`\``,t=[{title:"Can the next meeting reuse a room?",intuition:"If even the earliest-ending room is busy, every room is busy.",approach:"If the earliest room is free by the start, reuse it without opening a room. Otherwise open one new room.",hints:["The smallest end time summarizes whether any room is free."],code:`function solve(earliestEnd, start) {
    if (earliestEnd <= start) return 0;
    return 1;
}`,pythonCode:`def solve(earliestEnd, start):
    if earliestEnd <= start:
        return 0
    return 1`,englishPseudocode:{javascript:`FUNCTION Can the next meeting reuse a room?
    If the earliest room is free by the start, reuse it without opening a room.
    Otherwise open one new room.`,python:`FUNCTION Can the next meeting reuse a room?
    If the earliest room is free by the start, reuse it without opening a room.
    Otherwise open one new room.`},walkthrough:`If the first free room ends at 4, a meeting at 4 reuses it.
A meeting at 3 would need a new room.`,pythonWalkthrough:`If the first free room ends at 4, a meeting at 4 reuses it.
A meeting at 3 would need a new room.`,explanation:"A min-heap exposes that earliest end. Replace the reused room’s old end with the new meeting’s end.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`earliestEnd = 4
start = 4
Output = 0`}],n=[{args:[4,4],want:0},{args:[4,3],want:1}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
