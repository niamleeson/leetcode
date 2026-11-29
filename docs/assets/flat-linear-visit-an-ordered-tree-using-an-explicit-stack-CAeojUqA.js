const n="Node numbers index lists of ordered child node numbers in a rooted tree. Root 0 exists unless the list is empty. Return preorder traversal, visiting children from left to right.\n\n**Examples**\n\n```text\nchildren = [[1, 2], [3], [], []]\nOutput = [0, 1, 3, 2]\n```\n\n```text\nchildren = []\nOutput = []\n```",e=[{title:"Visit an ordered tree using an explicit stack",intuition:"A stack visits its latest push first. Pushing rightmost children first makes the leftmost child the next visit.",approach:"If the tree is empty, return no visits. Begin with the root pending. Pop and record the next node. Push its children from right to left, then repeat until no work remains. Return the visit order.",hints:["Which sibling should be pushed last?"],code:`function solve(children) {
    if (children.length === 0) {
        return [];
    }
    const pending = [0];
    const order = [];
    while (pending.length > 0) {
        const node = pending.pop();
        order.push(node);
        for (let i = children[node].length - 1; i > -1; i--) {
            pending.push(children[node][i]);
        }
    }
    return order;
}`,pythonCode:`def solve(children):
    if len(children) == 0:
        return []
    pending, order = [0], []
    while len(pending) > 0:
        node = pending.pop()
        order.append(node)
        for i in range(len(children[node]) - 1, -1, -1):
            pending.append(children[node][i])
    return order`,englishPseudocode:{javascript:`FUNCTION visit an ordered tree using an explicit stack
    If the tree is empty, return no visits
    Begin with the root pending
    Pop and record the next node
    Push its children from right to left, then repeat until no work remains
    Return the visit order`,python:`FUNCTION visit an ordered tree using an explicit stack
    If the tree is empty, return no visits
    Begin with the root pending
    Pop and record the next node
    Push its children from right to left, then repeat until no work remains
    Return the visit order`},walkthrough:`1. In [[1,2],[3],[],[]], visit 0 and push 2 then 1.
2. Visit 1 and push 3, then visit 3. Node 2 is still pending and is visited last.
3. Return [0,1,3,2].`,pythonWalkthrough:`1. In [[1,2],[3],[],[]], visit 0 and push 2 then 1.
2. Visit 1 and push 3, then visit 3. Node 2 is still pending and is visited last.
3. Return [0,1,3,2].`,explanation:"All the work below one child finishes before its sibling is popped, preserving depth-first order.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of nodes, including pending work and returned visits"},example:`children = [[1, 2], [3], [], []]
Output = [0, 1, 3, 2]`}],t=[{args:[[[1,2],[3],[],[]]],want:[0,1,3,2]},{args:[[]],want:[]},{args:[[[]]],want:[0]}],i={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,i as default,n as descriptionMarkdown,e as solutions};
