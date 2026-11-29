const e=`During DFS of a simple undirected graph, the current vertex has these neighbors, its parent, and a list of previously visited vertices. Return whether any visited neighbor is different from the parent.

**Examples**

\`\`\`text
neighbors = [1, 3, 0]
parent = 1
visited = [0, 1, 2]
Output = true
\`\`\`

\`\`\`text
neighbors = [1, 3]
parent = 1
visited = [0, 1, 2]
Output = false
\`\`\``,n=[{title:"Recognize a non-parent edge",intuition:"An undirected edge points back toward the parent as well. A visited neighbor reached by a different edge closes a cycle in DFS.",approach:"Ignore the edge to the parent when looking for an already visited neighbor.",hints:["Why does seeing the parent again happen in an ordinary tree?"],code:`function solve(neighbors, parent, visited) {
    const seen = new Set(visited);
    return neighbors.some(v => v !== parent && seen.has(v));
}`,pythonCode:`def solve(neighbors, parent, visited):
    seen = set(visited)
    return any(v != parent and v in seen for v in neighbors)`,englishPseudocode:{javascript:`FUNCTION recognize a non-parent edge
    Remember the previously visited vertices
    For each neighbor:
        Return true if it was visited and differs from the parent
    Return false if no neighbor meets both conditions`,python:`FUNCTION recognize a non-parent edge
    Remember the previously visited vertices
    For each neighbor:
        Return true if it was visited and differs from the parent
    Return false if no neighbor meets both conditions`},walkthrough:`Neighbors [1,3,0], parent 1, visited [0,1,2].
Ignore 1, skip unseen 3, then recognize the edge back to 0.
Return true.`,pythonWalkthrough:`Neighbors [1,3,0], parent 1, visited [0,1,2].
Ignore 1, skip unseen 3, then recognize the edge back to 0.
Return true.`,explanation:"A tree must also be connected. Starting one search and checking how many vertices it reaches tests that separate requirement.",timeComplexity:"O(D + V)",spaceComplexity:"O(V)",variables:{D:"number of neighbors",V:"number of visited vertices"},example:`neighbors = [1, 3, 0]
parent = 1
visited = [0, 1, 2]
Output = true`}],t=[{args:[[1,3,0],1,[0,1,2]],want:!0},{args:[[1,3],1,[0,1,2]],want:!1}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
