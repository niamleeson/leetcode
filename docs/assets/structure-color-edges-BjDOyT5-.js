const e=`Each vertex already has color 0 or 1. Edges are pairs of valid vertex indices. Return whether every edge connects vertices with different colors.

**Examples**

\`\`\`text
colors = [0, 1, 0]
edges = [[0, 1], [1, 2]]
Output = true
\`\`\`

\`\`\`text
colors = [0, 1, 0]
edges = [[0, 1], [0, 2]]
Output = false
\`\`\``,s=[{title:"Check a two-color assignment",intuition:"A two-color assignment is valid exactly when all of its individual edge checks pass.",hints:["Can any later edge fix an earlier conflict?"],approach:"Check both endpoints of each edge and stop at the first conflict.",explanation:"Testing each edge once verifies the entire supplied coloring.",code:`function solve(colors, edges) {
    for (const [a, b] of edges) {
        if (colors[a] === colors[b]) return false;
    }
    return true;
}`,pythonCode:`def solve(colors, edges):
    for a, b in edges:
        if colors[a] == colors[b]:
            return False
    return True`,englishPseudocode:{javascript:`FUNCTION check a two-color assignment
    For each edge:
        If its endpoints share a color:
            Report that the assignment fails.
    Report success after all edges pass.`,python:`FUNCTION check a two-color assignment
    For each edge:
        If its endpoints share a color:
            Report that the assignment fails.
    Report success after all edges pass.`},walkthrough:`Edge 0–1 joins colors 0 and 1.
Edge 1–2 joins colors 1 and 0.
Both pass, so return true.`,pythonWalkthrough:`Edge 0–1 joins colors 0 and 1.
Edge 1–2 joins colors 1 and 0.
Both pass, so return true.`,timeComplexity:"O(E)",spaceComplexity:"O(1)",variables:{E:"Number of edges."},example:`colors = [0, 1, 0]
edges = [[0, 1], [1, 2]]
Output = true`}],n=[{args:[[0,1,0],[[0,1],[1,2]]],want:!0},{args:[[0,1,0],[[0,1],[0,2]]],want:!1},{args:[[],[]],want:!0}],o={descriptionMarkdown:e,solutions:s,cases:n};export{n as cases,o as default,e as descriptionMarkdown,s as solutions};
