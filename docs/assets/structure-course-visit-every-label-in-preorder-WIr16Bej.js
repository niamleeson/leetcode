const e="A binary tree is either null or [value, left subtree, right subtree]. Return the preorder list of node labels. At each node, use this order: record the parent label, visit the left subtree, visit the right subtree.\n\n**Examples**\n\n```text\ntree = [4, [2, null, [3, null, null]], [7, null, null]]\nOutput = [4, 2, 3, 7]\n```\n\n```text\ntree = null\nOutput = []\n```",t=[{title:"Visit every label in preorder",intuition:"Each subtree follows the same three-part rule. The position at which you record the parent determines the traversal.",approach:"Build one shared output list while visiting each child in the required order.",hints:["When should the root appear relative to its two branches?"],code:`function solve(tree) {
    const order = [];
    function visit(node) {
        if (node === null) return;
        order.push(node[0]);
        visit(node[1]);
        visit(node[2]);
    }
    visit(tree);
    return order;
}`,pythonCode:`def solve(tree):
    order = []
    def visit(node):
        if node is None:
            return
        order.append(node[0])
        visit(node[1])
        visit(node[2])
    visit(tree)
    return order`,englishPseudocode:{javascript:`FUNCTION visit every label in preorder
    Prepare an empty visit log
    FUNCTION visit one node:
        For an empty node, finish this call
        Record the parent label
        Visit the left subtree
        Visit the right subtree
    Visit the root and return the log`,python:`FUNCTION visit every label in preorder
    Prepare an empty visit log
    FUNCTION visit one node:
        For an empty node, finish this call
        Record the parent label
        Visit the left subtree
        Visit the right subtree
    Visit the root and return the log`},walkthrough:"Record 4 before entering its left child. Record 2, then its right child 3. Return to 4 and visit 7. The result is [4, 2, 3, 7].",pythonWalkthrough:"Record 4 before entering its left child. Record 2, then its right child 3. Return to 4 and visit 7. The result is [4, 2, 3, 7].",explanation:"A node is entered once and appends its own label once.",timeComplexity:"O(N)",spaceComplexity:"O(N + H)",variables:{N:"number of nodes",H:"number of nodes on the longest root-to-leaf path"},example:`tree = [4, [2, null, [3, null, null]], [7, null, null]]
Output = [4, 2, 3, 7]`}],n=[{args:[[4,[2,null,[3,null,null]],[7,null,null]]],want:[4,2,3,7]},{args:[null],want:[]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
