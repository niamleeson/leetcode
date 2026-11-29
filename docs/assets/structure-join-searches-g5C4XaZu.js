const e=`Two searches advance from opposite ends of an undirected graph. The tiny lists left and right contain distinct vertex IDs reached on each side. Return the first ID in left also reached from the right, or -1 if there is none.

**Examples**

\`\`\`text
left = [0, 2, 3]
right = [4, 3]
Output = 3
\`\`\`

\`\`\`text
left = [1]
right = [2]
Output = -1
\`\`\``,t=[{title:"Recognize a meeting of two searches",intuition:"A common vertex joins the known route from one end to a known route from the other.",hints:["Which collection will you look each left-side vertex up in?"],approach:"Store the right-side discoveries in a set, then scan the left side in order.",explanation:"This checks the stopping condition after a two-ended search expands a layer.",code:`function solve(left, right) {
    const seen = new Set(right);
    for (const v of left) {
        if (seen.has(v)) return v;
    }
    return -1;
}`,pythonCode:`def solve(left, right):
    seen = set(right)
    for v in left:
        if v in seen:
            return v
    return -1`,englishPseudocode:{javascript:`FUNCTION recognize a meeting of two searches
    Remember the vertices reached from the right.
    For each vertex reached from the left:
        If the right search has seen it, return the meeting vertex.
    Report that the searches have not met.`,python:`FUNCTION recognize a meeting of two searches
    Remember the vertices reached from the right.
    For each vertex reached from the left:
        If the right search has seen it, return the meeting vertex.
    Report that the searches have not met.`},walkthrough:`The right side has reached 4 and 3.
Left vertex 0 is missing from that set. So is 2.
Vertex 3 appears on both sides. Return 3.`,pythonWalkthrough:`The right side has reached 4 and 3.
Left vertex 0 is missing from that set. So is 2.
Vertex 3 appears on both sides. Return 3.`,timeComplexity:"O(L + R)",spaceComplexity:"O(R)",variables:{L:"Number of vertices on the left.",R:"Number of vertices on the right."},example:`left = [0, 2, 3]
right = [4, 3]
Output = 3`}],n=[{args:[[0,2,3],[4,3]],want:3},{args:[[1],[2]],want:-1},{args:[[],[]],want:-1}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
