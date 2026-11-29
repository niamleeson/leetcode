const e=`Begin at (0,0) in the nonnegative quadrant. The first move goes right or down. The second goes left or up. Repeat these two rules indefinitely, staying in the quadrant. You may stop before making any moves. Return whether the given nonnegative target cell is reachable.

**Examples**

\`\`\`text
row = 0
col = 1
Output = true
\`\`\`

\`\`\`text
row = 1
col = 1
Output = false
\`\`\``,t=[{title:"Which cells can alternating unit moves reach?",intuition:"Outward and inward moves alternate the coordinate sum between zero and one. Only three cells in the quadrant have those sums.",hints:["Which nonnegative coordinate pairs add to zero or one?"],approach:"Check whether the target is the origin or either outward neighbor.",explanation:"Every cell allowed by this bound is reachable immediately. A target of sum two or more is impossible even after many moves.",code:`function solve(row, col) {
    return row + col <= 1;
}`,pythonCode:`def solve(row, col):
    return row + col <= 1`,englishPseudocode:{javascript:`FUNCTION which cells can alternating unit moves reach?
    Find the target’s distance from the origin.
    Report whether it is the origin or one outward step away.`,python:`FUNCTION which cells can alternating unit moves reach?
    Find the target’s distance from the origin.
    Report whether it is the origin or one outward step away.`},walkthrough:`Target (0,1) has sum 1 and is reached by moving right.
A second move brings the sum back to 0. The next outward move can reach either neighbor again.
Return true.`,pythonWalkthrough:`Target (0,1) has sum 1 and is reached by moving right.
A second move brings the sum back to 0. The next outward move can reach either neighbor again.
Return true.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`row = 0
col = 1
Output = true`}],n=[{args:[0,1],want:!0},{args:[1,1],want:!1},{args:[0,0],want:!0},{args:[1,0],want:!0}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
