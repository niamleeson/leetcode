const n=`The landing has just moved from i−1 to i. Jumps must cover short through long positions, inclusive, with 1 ≤ short ≤ long. Return [entering, leaving]: the new launch index and the one that just expired. Use −1 for an index before the board.

**Examples**

\`\`\`text
i = 6
short = 2
long = 4
Output = [4, 1]
\`\`\`

\`\`\`text
i = 2
short = 2
long = 4
Output = [0, -1]
\`\`\`

\`\`\`text
i = 1
short = 3
long = 4
Output = [-1, -1]
\`\`\``,e=[{title:"Slide the launch range one landing",intuition:"Moving the landing one place admits the new right endpoint and drops the position just before the new left endpoint.",approach:"Compare the old and new inclusive ranges and report only the two changed positions.",hints:["The new left endpoint still belongs to the range. Which position fell out?"],code:`function solve(i, short, long) {
    const entering = Math.max(-1, i - short);
    const leaving = Math.max(-1, i - long - 1);
    return [entering, leaving];
}`,pythonCode:`def solve(i, short, long):
    entering = max(-1, i - short)
    leaving = max(-1, i - long - 1)
    return [entering, leaving]`,englishPseudocode:{javascript:`FUNCTION Slide the launch range one landing
    Find the launch that has just become far enough behind the new landing.
    Find the launch one place beyond the longest legal jump.
    Report each index, using the missing marker for an index before the board.`,python:`FUNCTION Slide the launch range one landing
    Find the launch that has just become far enough behind the new landing.
    Find the launch one place beyond the longest legal jump.
    Report each index, using the missing marker for an index before the board.`},walkthrough:`At landing 5 with jumps 2 through 4, possible starts are [1, 2, 3].
Landing 6 allows [2, 3, 4].
Index 4 entered and 1 left. Return [4, 1].`,pythonWalkthrough:`At landing 5 with jumps 2 through 4, possible starts are [1, 2, 3].
Landing 6 allows [2, 3, 4].
Index 4 entered and 1 left. Return [4, 1].`,explanation:"Once these indices are known, a running source count changes only when an entering or leaving position was reachable.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`i = 6
short = 2
long = 4
Output = [4, 1]`}],t=[{args:[6,2,4],want:[4,1]},{args:[2,2,4],want:[0,-1]},{args:[1,3,4],want:[-1,-1]}],o={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,o as default,n as descriptionMarkdown,e as solutions};
