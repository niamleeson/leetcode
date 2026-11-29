const e=`In an undirected DFS tree give the child’s discovery time, a list of discovery times reached by its non-parent back edges, and the earliest times already returned by its children. Return the earliest of all these times. This tiny graph has no parallel edges.

**Examples**

\`\`\`text
time = 6
back = [4]
children = [5, 8]
Output = 4
\`\`\`

\`\`\`text
time = 3
back = []
children = []
Output = 3
\`\`\``,t=[{title:"Remember the earliest escape from a DFS subtree",intuition:"A subtree can escape from the current vertex directly or along an escape already found by a child.",hints:["Which timestamp is a valid answer even for a leaf with no back edge?"],approach:"Start with the discovery time, then lower it with each direct or child escape time.",explanation:"This summary is the low-link value used when testing a DFS tree edge for a bridge.",code:`function solve(time, back, children) {
    let low = time;
    for (const t of back) low = Math.min(low, t);
    for (const t of children) low = Math.min(low, t);
    return low;
}`,pythonCode:`def solve(time, back, children):
    low = time
    for t in back:
        low = min(low, t)
    for t in children:
        low = min(low, t)
    return low`,englishPseudocode:{javascript:`FUNCTION remember the earliest escape from a dfs subtree
    Begin with the discovery time of this vertex.
    For each back edge, keep its destination time if it is earlier.
    For each child, keep its reported time if it is earlier.
    Return the earliest time found.`,python:`FUNCTION remember the earliest escape from a dfs subtree
    Begin with the discovery time of this vertex.
    For each back edge, keep its destination time if it is earlier.
    For each child, keep its reported time if it is earlier.
    Return the earliest time found.`},walkthrough:`Start at time 6.
A direct back edge reaches time 4. Keep 4.
Children report 5 and 8. Neither is earlier. Return 4.`,pythonWalkthrough:`Start at time 6.
A direct back edge reaches time 4. Keep 4.
Children report 5 and 8. Neither is earlier. Return 4.`,timeComplexity:"O(B + C)",spaceComplexity:"O(1)",variables:{B:"Number of direct back edges.",C:"Number of DFS children."},example:`time = 6
back = [4]
children = [5, 8]
Output = 4`}],i=[{args:[6,[4],[5,8]],want:4},{args:[3,[],[]],want:3},{args:[7,[],[2]],want:2}],r={descriptionMarkdown:e,solutions:t,cases:i};export{i as cases,r as default,e as descriptionMarkdown,t as solutions};
