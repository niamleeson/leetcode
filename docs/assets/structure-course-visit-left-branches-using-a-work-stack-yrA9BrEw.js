const e="A binary tree is either null or [value, left subtree, right subtree]. Return root-left-right preorder labels using an explicit stack.\n\n**Examples**\n\n```text\ntree = [4, [2, null, [3, null, null]], [7, null, null]]\nOutput = [4, 2, 3, 7]\n```\n\n```text\ntree = null\nOutput = []\n```",n=[{title:"Visit left branches using a work stack",intuition:"A stack gives you the most recently added child first.",approach:"Pop one node, record it, and schedule its children in reverse visit order.",hints:["Which child should be pushed last to visit it next?"],code:`function solve(tree) {
    const order = [];
    const pending = tree === null ? [] : [tree];
    while (pending.length) {
        const [value, left, right] = pending.pop();
        order.push(value);
        if (right !== null) pending.push(right);
        if (left !== null) pending.push(left);
    }
    return order;
}`,pythonCode:`def solve(tree):
    order = []
    pending = [] if tree is None else [tree]
    while pending:
        value, left, right = pending.pop()
        order.append(value)
        if right is not None:
            pending.append(right)
        if left is not None:
            pending.append(left)
    return order`,englishPseudocode:{javascript:`FUNCTION visit left branches using a work stack
    Put the root on the stack when present
    While work remains:
        Record the most recently scheduled node
        Schedule its right child first, then its left child
    Return all recorded labels`,python:`FUNCTION visit left branches using a work stack
    Put the root on the stack when present
    While work remains:
        Record the most recently scheduled node
        Schedule its right child first, then its left child
    Return all recorded labels`},walkthrough:"Pop 4, record it, and push 7 then 2. Pop 2 and push 3. Pop 3, then 7. The list is [4, 2, 3, 7].",pythonWalkthrough:"Pop 4, record it, and push 7 then 2. Pop 2 and push 3. Pop 3, then 7. The list is [4, 2, 3, 7].",explanation:"When both children exist, the left subtree is completely processed before the right subtree becomes the top of the stack.",timeComplexity:"O(N)",spaceComplexity:"O(N + H)",variables:{N:"number of nodes",H:"number of nodes on the longest root-to-leaf path"},example:`tree = [4, [2, null, [3, null, null]], [7, null, null]]
Output = [4, 2, 3, 7]`}],t=[{args:[[4,[2,null,[3,null,null]],[7,null,null]]],want:[4,2,3,7]},{args:[null],want:[]}],l={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,l as default,e as descriptionMarkdown,n as solutions};
