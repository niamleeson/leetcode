const t=`A histogram stack stores [earliest start, height] entries in strictly increasing height order. A shorter incoming bar at index i pops taller entries. Return the earliest start the incoming bar inherits. For this exercise its height differs from every stacked height.

**Examples**

\`\`\`text
stack = [[0, 1], [1, 3], [2, 5]]
i = 4
height = 2
Output = 1
\`\`\`

\`\`\`text
stack = [[0, 1]]
i = 1
height = 4
Output = 1
\`\`\``,e=[{title:"Carry the earliest start after a pop",intuition:"Every popped taller bar covers a region the new shorter height can also cover. The oldest popped start is the new rectangle’s left edge.",approach:"Begin the new span at its own position. Return the earliest start reached.",hints:["When a taller height ends, its former positions still fit the new shorter height."],code:`function solve(stack, i, height) {
    let start = i;
    while (stack.length > 0 && stack.at(-1)[1] > height) {
        start = stack.pop()[0];
    }
    return start;
}`,pythonCode:`def solve(stack, i, height):
    start = i
    while len(stack) > 0 and stack[-1][1] > height:
        start = stack.pop()[0]
    return start`,englishPseudocode:{javascript:`FUNCTION carry the earliest start after a pop
    Begin the new span at its own position
    While the latest saved bar is taller:
        Remove that bar and inherit its earliest start
    Return the earliest start reached`,python:`FUNCTION carry the earliest start after a pop
    Begin the new span at its own position
    While the latest saved bar is taller:
        Remove that bar and inherit its earliest start
    Return the earliest start reached`},walkthrough:`The stack holds [[0, 1], [1, 3], [2, 5]]. Height 2 arrives at index 4.
Pop height 5 and inherit 2. Pop height 3 and inherit 1.
Height 1 stops the expansion. Return start 1.`,pythonWalkthrough:`The stack holds [[0, 1], [1, 3], [2, 5]]. Height 2 arrives at index 4.
Pop height 5 and inherit 2. Pop height 3 and inherit 1.
Height 1 stops the expansion. Return start 1.`,explanation:"Every popped entry is finished on the right by the incoming bar. The incoming bar can extend left through all those finished rectangles.",timeComplexity:"O(P + 1)",spaceComplexity:"O(1)",variables:{P:"Number of popped entries."},example:`stack = [[0, 1], [1, 3], [2, 5]]
i = 4
height = 2
Output = 1`}],n=[{args:[[[0,1],[1,3],[2,5]],4,2],want:1},{args:[[[0,1]],1,4],want:1}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
