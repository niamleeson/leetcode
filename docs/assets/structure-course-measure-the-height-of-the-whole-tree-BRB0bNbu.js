const e="A binary tree is either null or [value, left subtree, right subtree]. Return height measured in nodes, assigning an empty tree height zero.\n\n**Examples**\n\n```text\ntree = [4, [2, null, [3, null, null]], [7, null, null]]\nOutput = 3\n```\n\n```text\ntree = null\nOutput = 0\n```",t=[{title:"Measure the height of the whole tree",intuition:"A deepest path follows only one child.",approach:"Add one level to the greater child height.",hints:["Should the two child heights be added or compared?"],code:`function solve(tree) {
    if (tree === null) return 0;
    const left = solve(tree[1]);
    const right = solve(tree[2]);
    return 1 + Math.max(left, right);
}`,pythonCode:`def solve(tree):
    if tree is None:
        return 0
    left = solve(tree[1])
    right = solve(tree[2])
    return 1 + max(left, right)`,englishPseudocode:{javascript:`FUNCTION measure the height of the whole tree
    If there is no node, return height zero
    Find the answer for the left child
    Find the answer for the right child
    Count the parent above its deeper child`,python:`FUNCTION measure the height of the whole tree
    If there is no node, return height zero
    Find the answer for the left child
    Find the answer for the right child
    Count the parent above its deeper child`},walkthrough:"Nodes 3 and 7 each have height 1. Node 2 adds itself above 3 for height 2. Root 4 compares 2 with 1 and returns 3.",pythonWalkthrough:"Nodes 3 and 7 each have height 1. Node 2 adds itself above 3 for height 2. Root 4 compares 2 with 1 and returns 3.",explanation:"The deeper child supplies a path reaching the claimed depth, and the other side cannot reach farther.",timeComplexity:"O(N)",spaceComplexity:"O(H)",variables:{N:"number of nodes",H:"number of nodes on the longest root-to-leaf path"},example:`tree = [4, [2, null, [3, null, null]], [7, null, null]]
Output = 3`}],n=[{args:[[4,[2,null,[3,null,null]],[7,null,null]]],want:3},{args:[null],want:0}],h={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,h as default,e as descriptionMarkdown,t as solutions};
