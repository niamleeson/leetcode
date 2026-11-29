const e=`Three sorted stone positions have left and right gap sizes supplied as counts of empty positions. Each move takes an endpoint stone to an unoccupied interior position. Return whether the stones can be made consecutive using at most one move.

**Examples**

\`\`\`text
left = 1
right = 4
Output = true
\`\`\`

\`\`\`text
left = 2
right = 2
Output = false
\`\`\``,t=[{title:"Decide if one stone move suffices",intuition:"A neighboring pair lets the remote stone complete a triple. A pair separated by just one hole lets the remote stone fill its middle.",hints:["If both gaps contain at least two holes, can the two stones you leave in place fit in a consecutive triple?"],approach:"Check whether either stationary neighboring pair is separated by at most one empty position.",explanation:"If both gaps are larger, every stationary pair is too far apart to belong to any consecutive triple.",code:`function solve(left, right) {
    return Math.min(left, right) <= 1;
}`,pythonCode:`def solve(left, right):
    return min(left, right) <= 1`,englishPseudocode:{javascript:`FUNCTION decide if one stone move suffices
    Look at the tighter gap between neighboring stones.
    Report that one move suffices when this gap has at most one hole.`,python:`FUNCTION decide if one stone move suffices
    Look at the tighter gap between neighboring stones.
    Report that one move suffices when this gap has at most one hole.`},walkthrough:`Gaps 1 and 4 could come from positions 2, 4 and 9.
Leave 2 and 4 fixed and move 9 into the single hole at 3.
The result is consecutive. Return true.`,pythonWalkthrough:`Gaps 1 and 4 could come from positions 2, 4 and 9.
Leave 2 and 4 fixed and move 9 into the single hole at 3.
The result is consecutive. Return true.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = 1
right = 4
Output = true`}],n=[{args:[1,4],want:!0},{args:[2,2],want:!1},{args:[0,0],want:!0},{args:[0,5],want:!0}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
