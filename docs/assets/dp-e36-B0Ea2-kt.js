const e=`For a four-node tree, remove a specified edge. Return the number of nodes in each component using the child subtree size.

children is a rooted tree indexed from zero. child is a non-root index whose parent edge is removed. Return [child side, root side].

**Examples**

\`\`\`text
children = [[1, 2], [3], [], []]
child = 1
Output = [2, 2]
\`\`\`

\`\`\`text
children = [[1, 2], [3], [], []]
child = 3
Output = [1, 3]
\`\`\``,n=[{title:"Count nodes on each side",intuition:"Removing the edge from a parent to its child disconnects exactly that child’s subtree. All remaining nodes are on the original root’s side.",approach:"Run a subtree-size search from the designated child. Subtract that count from the size of the whole tree to get the opposite component.",hints:["Can you count the second side without a second traversal?"],code:`function solve(children, child) {
    function size(node) {
        let count = 1;
        for (const next of children[node]) count += size(next);
        return count;
    }
    const below = size(child);
    return [below, children.length - below];
}`,pythonCode:`def solve(children, child):
    def size(node):
        count = 1
        for nextNode in children[node]:
            count += size(nextNode)
        return count
    below = size(child)
    return [below, len(children) - below]`,englishPseudocode:{javascript:`FUNCTION count nodes on each side
    FUNCTION count a subtree:
        Count its root once
        Add the sizes returned by all its child subtrees
        Return the total
    Count the subtree below the removed edge
    Return its size and the number of nodes outside it`,python:`FUNCTION count nodes on each side
    FUNCTION count a subtree:
        Count its root once
        Add the sizes returned by all its child subtrees
        Return the total
    Count the subtree below the removed edge
    Return its size and the number of nodes outside it`},walkthrough:`In [[1,2],[3],[],[]], remove the parent edge of child 1.
Its child 3 has size 1.
Node 1 has size 1 + 1 = 2.
The whole tree has 4 nodes, leaving 4 − 2 = 2 on the other side.
Return [2,2].`,pythonWalkthrough:`In [[1,2],[3],[],[]], remove the parent edge of child 1.
Its child 3 has size 1.
Node 1 has size 1 + 1 = 2.
The whole tree has 4 nodes, leaving 4 − 2 = 2 on the other side.
Return [2,2].`,explanation:"A tree has a unique path between each pair of nodes. Every path from the designated child to a node outside its subtree crosses the one edge being removed.",timeComplexity:"O(S)",spaceComplexity:"O(H)",variables:{S:"number of nodes below the removed edge",H:"height of that subtree"},example:`children = [[1, 2], [3], [], []]
child = 1
Output = [2, 2]`}],t=[{args:[[[1,2],[3],[],[]],1],want:[2,2]},{args:[[[1,2],[3],[],[]],3],want:[1,3]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
