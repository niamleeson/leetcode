const e=`The left descent has finished. A nonempty stack holds pending nodes from bottom to top. Given each node’s right child or −1, return [visited node,root of the next descent,remaining stack].

**Examples**

\`\`\`text
stack = [0, 1, 2]
right = [-1, -1, 3, -1]
Output = [2, 3, [0, 1]]
\`\`\`

\`\`\`text
stack = [0]
right = [-1]
Output = [0, -1, []]
\`\`\``,t=[{title:"Resume after one inorder visit",intuition:"After the visit, the visited node’s right subtree comes before every older pending ancestor.",approach:"Pop one node, inspect its right link, and preserve the rest of the stack for later.",hints:["Does a right child come before or after the saved parent?"],code:`function solve(stack, right) {
    const visited = stack.pop();
    return [visited, right[visited], stack];
}`,pythonCode:`def solve(stack, right):
    visited = stack.pop()
    return [visited, right[visited], stack]`,englishPseudocode:{javascript:`FUNCTION resume after one inorder visit
    Remove and visit the most recently saved node
    Choose its right child as the next subtree to descend
    Return that visit, the next root and the older pending nodes`,python:`FUNCTION resume after one inorder visit
    Remove and visit the most recently saved node
    Choose its right child as the next subtree to descend
    Return that visit, the next root and the older pending nodes`},walkthrough:`1. Pending stack [0,1,2] and right links [-1,-1,3,-1].
2. Visit node 2, which exposes right child 3. Nodes 0 and 1 still wait.
3. Return [2,3,[0,1]].`,pythonWalkthrough:`1. Pending stack [0,1,2] and right links [-1,-1,3,-1].
2. Visit node 2, which exposes right child 3. Nodes 0 and 1 still wait.
3. Return [2,3,[0,1]].`,explanation:"A missing right child means the next descent does nothing and the next saved ancestor can be visited.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`stack = [0, 1, 2]
right = [-1, -1, 3, -1]
Output = [2, 3, [0, 1]]`}],n=[{args:[[0,1,2],[-1,-1,3,-1]],want:[2,3,[0,1]]},{args:[[0],[-1]],want:[0,-1,[]]}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
