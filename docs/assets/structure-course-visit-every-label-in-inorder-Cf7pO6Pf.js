const e="A binary tree is either null or [value, left subtree, right subtree]. Return the inorder list of node labels. At each node, use this order: visit the left subtree, record the parent label, visit the right subtree.\n\n**Examples**\n\n```text\ntree = [4, [2, null, [3, null, null]], [7, null, null]]\nOutput = [2, 3, 4, 7]\n```\n\n```text\ntree = null\nOutput = []\n```",t=[{title:"Visit every label in inorder",intuition:"Each subtree follows the same three-part rule. The position at which you record the parent determines the traversal.",approach:"Build one shared output list while visiting each child in the required order.",hints:["When should the root appear relative to its two branches?"],code:`function solve(tree) {
    const order = [];
    function visit(node) {
        if (node === null) return;
        visit(node[1]);
        order.push(node[0]);
        visit(node[2]);
    }
    visit(tree);
    return order;
}`,pythonCode:`def solve(tree):
    order = []
    def visit(node):
        if node is None:
            return
        visit(node[1])
        order.append(node[0])
        visit(node[2])
    visit(tree)
    return order`,englishPseudocode:{javascript:`FUNCTION visit every label in inorder
    Prepare an empty visit log
    FUNCTION visit one node:
        For an empty node, finish this call
        Visit the left subtree
        Record the parent label
        Visit the right subtree
    Visit the root and return the log`,python:`FUNCTION visit every label in inorder
    Prepare an empty visit log
    FUNCTION visit one node:
        For an empty node, finish this call
        Visit the left subtree
        Record the parent label
        Visit the right subtree
    Visit the root and return the log`},walkthrough:"There is no left child at 2, so record 2, then its right child 3. Return to the root and record 4. Its right child contributes 7. Return [2, 3, 4, 7].",pythonWalkthrough:"There is no left child at 2, so record 2, then its right child 3. Return to the root and record 4. Its right child contributes 7. Return [2, 3, 4, 7].",explanation:"A node is entered once and appends its own label once.",timeComplexity:"O(N)",spaceComplexity:"O(N + H)",variables:{N:"number of nodes",H:"number of nodes on the longest root-to-leaf path"},example:`tree = [4, [2, null, [3, null, null]], [7, null, null]]
Output = [2, 3, 4, 7]`}],n=[{args:[[4,[2,null,[3,null,null]],[7,null,null]]],want:[2,3,4,7]},{args:[null],want:[]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
