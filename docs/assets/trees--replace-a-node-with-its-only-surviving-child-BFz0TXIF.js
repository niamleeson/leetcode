const e=`The node to delete has at most one child. Given its left and right branches in nested node form or null, return the branch that should replace it.

**Examples**

\`\`\`text
left = null
right = [8, null, null]
Output = [8, null, null]
\`\`\`

\`\`\`text
left = null
right = null
Output = null
\`\`\`

\`\`\`text
left = [2, null, null]
right = null
Output = [2, null, null]
\`\`\``,n=[{title:"Replace a node with its only surviving child",intuition:"With at most one child, deletion leaves exactly one branch, possibly empty, to reconnect at the parent.",approach:"Return the existing child or an empty branch when both are missing.",hints:["What subtree should the caller attach where the removed node stood?"],code:`function solve(left, right) {
    if (left !== null) {
        return left;
    }
    return right;
}`,pythonCode:`def solve(left, right):
    if left is not None:
        return left
    return right`,englishPseudocode:{javascript:`FUNCTION delete a node with at most one child
    If a left subtree survives, return its root
    Otherwise return the right subtree, which may also be empty`,python:`FUNCTION delete a node with at most one child
    If a left subtree survives, return its root
    Otherwise return the right subtree, which may also be empty`},walkthrough:`1. A node being removed has no left subtree and a right leaf [8,null,null].
2. The right leaf is the entire remaining subtree.
3. Return [8,null,null].`,pythonWalkthrough:`1. A node being removed has no left subtree and a right leaf [8,null,null].
2. The right leaf is the entire remaining subtree.
3. Return [8,null,null].`,explanation:"The two-child case needs a successor because neither child subtree can be discarded.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = null
right = [8, null, null]
Output = [8, null, null]`}],t=[{args:[null,[8,null,null]],want:[8,null,null]},{args:[null,null],want:null},{args:[[2,null,null],null],want:[2,null,null]}],l={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,l as default,e as descriptionMarkdown,n as solutions};
