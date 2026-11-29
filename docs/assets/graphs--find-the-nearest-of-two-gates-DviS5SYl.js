const t=`Rooms are positions on a line with no walls. Given the room position and two gate positions, return the fewest single-position moves to any gate.

**Examples**

\`\`\`text
room = 4
a = 0
b = 6
Output = 2
\`\`\`

\`\`\`text
room = 2
a = 2
b = 8
Output = 0
\`\`\``,e=[{title:"Find the nearest of two gates",intuition:"The first wave to reach a room starts at a nearest gate.",approach:"Measure the room’s distance to each gate and keep the smaller value.",hints:["Which gate would reach the room first if both waves move one step each minute?"],code:`function solve(room, a, b) {
    return Math.min(Math.abs(room - a), Math.abs(room - b));
}`,pythonCode:`def solve(room, a, b):
    return min(abs(room - a), abs(room - b))`,englishPseudocode:{javascript:`FUNCTION find the nearest of two gates
    Count the moves from the room to the first gate
    Count the moves to the second gate
    Return the smaller distance`,python:`FUNCTION find the nearest of two gates
    Count the moves from the room to the first gate
    Count the moves to the second gate
    Return the smaller distance`},walkthrough:`Room 4, gates 0 and 6.
Reaching gate 0 takes 4 moves.
Reaching gate 6 takes 2.
Return 2.`,pythonWalkthrough:`Room 4, gates 0 and 6.
Reaching gate 0 takes 4 moves.
Reaching gate 6 takes 2.
Return 2.`,explanation:"On a grid with walls, starting BFS from every gate together obtains the shortest reachable distance for each room.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`room = 4
a = 0
b = 6
Output = 2`}],o=[{args:[4,0,6],want:2},{args:[2,2,8],want:0}],n={descriptionMarkdown:t,solutions:e,cases:o};export{o as cases,n as default,t as descriptionMarkdown,e as solutions};
