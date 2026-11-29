const t=`Two strips cover closed stretches [left, right] on a ruler. Return the length they share. A single touching point has length zero. Endpoints are integers in nondecreasing order.

**Examples**

\`\`\`text
a = [1, 5]
b = [3, 8]
Output = 2
\`\`\`

\`\`\`text
a = [0, 2]
b = [2, 5]
Output = 0
\`\`\``,e=[{title:"How wide is the shared strip?",intuition:"The overlap starts only when both strips have begun and ends as soon as either stops.",approach:"Take the later start and the earlier end. Clamp a negative gap to zero.",hints:["Which left edge is inside both strips?"],code:`function solve(a, b) {
    const start = Math.max(a[0], b[0]);
    const end = Math.min(a[1], b[1]);
    return Math.max(0, end - start);
}`,pythonCode:`def solve(a, b):
    start = max(a[0], b[0])
    end = min(a[1], b[1])
    return max(0, end - start)`,englishPseudocode:{javascript:`FUNCTION how wide is the shared strip?
    Start the shared stretch at the later left edge
    End it at the earlier right edge
    Return its length, using zero if the edges cross`,python:`FUNCTION how wide is the shared strip?
    Start the shared stretch at the later left edge
    End it at the earlier right edge
    Return its length, using zero if the edges cross`},walkthrough:`For [1, 5] and [3, 8], both strips cover the ruler starting at 3.
The first strip ends at 5. The overlap is 2 units wide.
Return 2.`,pythonWalkthrough:`For [1, 5] and [3, 8], both strips cover the ruler starting at 3.
The first strip ends at 5. The overlap is 2 units wide.
Return 2.`,explanation:"Only the interval lying after both starts and before both ends can belong to both strips.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = [1, 5]
b = [3, 8]
Output = 2`}],n=[{args:[[1,5],[3,8]],want:2},{args:[[0,2],[2,5]],want:0},{args:[[8,9],[1,3]],want:0}],s={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,s as default,t as descriptionMarkdown,e as solutions};
