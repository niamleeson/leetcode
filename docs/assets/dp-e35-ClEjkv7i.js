const e=`Make one leaf the new root. Mark which distances increased by one and which decreased by one.

Node 0 is the central root and leaves are numbered 1 through leaves. newRoot names one of those leaves. Return new distance minus old distance for every node.

**Examples**

\`\`\`text
leaves = 2
newRoot = 1
Output = [1, -1, 1]
\`\`\`

\`\`\`text
leaves = 3
newRoot = 3
Output = [1, 1, 1, -1]
\`\`\``,n=[{title:"Move the root across one edge",intuition:"Moving from the center of a star to a leaf moves one edge closer to that leaf and one farther from every other node.",approach:"Keep the node order fixed while changing the starting point. Record whether each node is on the leaf side or center side of the crossed edge.",hints:["Which node is on the far side of the one edge you crossed?"],code:`function solve(leaves, newRoot) {
    const changes = [];
    for (let node = 0; node <= leaves; node++) {
        if (node === newRoot) changes.push(-1);
        else changes.push(1);
    }
    return changes;
}`,pythonCode:`def solve(leaves, newRoot):
    changes = []
    for node in range(leaves + 1):
        if node == newRoot:
            changes.append(-1)
        else:
            changes.append(1)
    return changes`,englishPseudocode:{javascript:`FUNCTION move the root across one edge
    Visit the original root and all leaf indices in order
        For the new root, record one edge closer
        For every other node, record one edge farther
    Return the distance changes by node`,python:`FUNCTION move the root across one edge
    Visit the original root and all leaf indices in order
        For the new root, record one edge closer
        For every other node, record one edge farther
    Return the distance changes by node`},walkthrough:`Original root 0 with leaves 1 and 2 has distances [0,1,1].
Move to leaf 1.
Distances from 1 become [1,0,2].
Root 0 is one farther, node 1 one closer, node 2 one farther.
Return [1,-1,1].`,pythonWalkthrough:`Original root 0 with leaves 1 and 2 has distances [0,1,1].
Move to leaf 1.
Distances from 1 become [1,0,2].
Root 0 is one farther, node 1 one closer, node 2 one farther.
Return [1,-1,1].`,explanation:"The new root is the only node on its side of the edge. Every route from it to any other node begins by going back to the old root, adding one edge.",timeComplexity:"O(L)",spaceComplexity:"O(L)",variables:{L:"number of leaves"},example:`leaves = 2
newRoot = 1
Output = [1, -1, 1]`}],o=[{args:[2,1],want:[1,-1,1]},{args:[3,3],want:[1,1,1,-1]}],t={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,t as default,e as descriptionMarkdown,n as solutions};
