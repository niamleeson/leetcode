const t=`Two equal-length Boolean lists describe the vertices of a directed graph in index order. Out says which vertices a chosen station can reach. Back says which can reach the station. Return the IDs that can make a round trip. Each list includes the station itself.

**Examples**

\`\`\`text
out = [true, true, true, false]
back = [true, false, true, true]
Output = [0, 2]
\`\`\`

\`\`\`text
out = [true]
back = [true]
Output = [0]
\`\`\``,e=[{title:"Find the group that can make a round trip",intuition:"Belonging to the same strongly connected component requires a path in both directions.",hints:["A station can send supplies to vertex 1. Does that alone ensure they can return?"],approach:"Collect the vertices present in both reachability lists.",explanation:"Any two members can travel between each other through the chosen station.",code:`function solve(out, back) {
    const group = [];
    for (let i = 0; i < out.length; i++) {
        if (out[i] && back[i]) group.push(i);
    }
    return group;
}`,pythonCode:`def solve(out, back):
    group = []
    for i in range(len(out)):
        if out[i] and back[i]:
            group.append(i)
    return group`,englishPseudocode:{javascript:`FUNCTION find the group that can make a round trip
    For each vertex in index order:
        If the station can reach it and it can reach the station:
            Add its ID to the group.
    Return the round-trip group.`,python:`FUNCTION find the group that can make a round trip
    For each vertex in index order:
        If the station can reach it and it can reach the station:
            Add its ID to the group.
    Return the round-trip group.`},walkthrough:`Vertex 0 passes both tests.
Vertex 1 has no route back.
Vertex 2 passes both tests.
Vertex 3 has no route out. Return [0, 2].`,pythonWalkthrough:`Vertex 0 passes both tests.
Vertex 1 has no route back.
Vertex 2 passes both tests.
Vertex 3 has no route out. Return [0, 2].`,timeComplexity:"O(V)",spaceComplexity:"O(V)",variables:{V:"Number of vertices."},example:`out = [true, true, true, false]
back = [true, false, true, true]
Output = [0, 2]`}],n=[{args:[[!0,!0,!0,!1],[!0,!1,!0,!0]],want:[0,2]},{args:[[!0],[!0]],want:[0]}],r={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,r as default,t as descriptionMarkdown,e as solutions};
