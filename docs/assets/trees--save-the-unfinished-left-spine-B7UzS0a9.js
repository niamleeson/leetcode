const e=`Node i has left child left[i] or −1. Starting at root, return the node IDs pushed as you descend left, in bottom-to-top stack order. The input is an acyclic tree; root may be −1.

**Examples**

\`\`\`text
left = [1, 2, -1]
root = 0
Output = [0, 1, 2]
\`\`\`

\`\`\`text
left = [-1]
root = -1
Output = []
\`\`\``,t=[{title:"Save the unfinished left spine",intuition:"An inorder traversal must finish the left subtree before visiting a pending parent. The deepest pending node is the first ready to visit.",approach:"Follow left links while saving each encountered node to return to later.",hints:["Should a parent be emitted when you first move down its left branch?"],code:`function solve(left, root) {
    const stack = [];
    let current = root;
    while (current !== -1) {
        stack.push(current);
        current = left[current];
    }
    return stack;
}`,pythonCode:`def solve(left, root):
    stack = []
    current = root
    while current != -1:
        stack.append(current)
        current = left[current]
    return stack`,englishPseudocode:{javascript:`FUNCTION save the unfinished left spine
    Begin at the supplied root
    While a node exists:
        Save it for a later visit
        Descend to its left child
    Return the pending nodes in stack order`,python:`FUNCTION save the unfinished left spine
    Begin at the supplied root
    While a node exists:
        Save it for a later visit
        Descend to its left child
    Return the pending nodes in stack order`},walkthrough:`1. Left links [1,2,-1], root 0. Save 0 and descend to 1.
2. Save 1 and descend to 2. Save 2, then reach −1.
3. Return [0,1,2]. Node 2 is now ready to visit.`,pythonWalkthrough:`1. Left links [1,2,-1], root 0. Save 0 and descend to 1.
2. Save 1 and descend to 2. Save 2, then reach −1.
3. Return [0,1,2]. Node 2 is now ready to visit.`,explanation:"If the root is missing, the old traversal context can resume immediately because no additional nodes were pushed.",timeComplexity:"O(H)",spaceComplexity:"O(H)",variables:{H:"number of nodes on the left spine"},example:`left = [1, 2, -1]
root = 0
Output = [0, 1, 2]`}],n=[{args:[[1,2,-1],0],want:[0,1,2]},{args:[[-1],-1],want:[]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
