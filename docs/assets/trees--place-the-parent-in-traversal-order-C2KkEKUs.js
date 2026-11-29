const e=`A parent and two leaf children have values root, left, and right. Given "pre", "in", or "post", return the three values in the requested depth-first order.

**Examples**

\`\`\`text
root = 5
left = 2
right = 8
order = "in"
Output = [2, 5, 8]
\`\`\`

\`\`\`text
root = 5
left = 2
right = 8
order = "post"
Output = [2, 8, 5]
\`\`\`

\`\`\`text
root = 5
left = 2
right = 8
order = "pre"
Output = [5, 2, 8]
\`\`\``,t=[{title:"Place the parent in traversal order",intuition:"The traversal names describe when the parent is processed relative to its two subtrees.",approach:"Keep left before right and place the parent at the requested point.",hints:["The left subtree is visited before the right in all three versions."],code:`function solve(root, left, right, order) {
    if (order === "pre") {
        return [root, left, right];
    }
    if (order === "in") {
        return [left, root, right];
    }
    return [left, right, root];
}`,pythonCode:`def solve(root, left, right, order):
    if order == "pre":
        return [root, left, right]
    if order == "in":
        return [left, root, right]
    return [left, right, root]`,englishPseudocode:{javascript:`FUNCTION order a parent and its children
    In preorder, visit the parent before both children
    In inorder, visit it between the children
    In postorder, visit it after both children`,python:`FUNCTION order a parent and its children
    In preorder, visit the parent before both children
    In inorder, visit it between the children
    In postorder, visit it after both children`},walkthrough:`1. For root 5 and children 2 and 8, choose inorder.
2. Visit 2, then root 5, then 8.
3. Return [2,5,8].`,pythonWalkthrough:`1. For root 5 and children 2 and 8, choose inorder.
2. Visit 2, then root 5, then 8.
3. Return [2,5,8].`,explanation:"A whole-tree traversal applies this same local ordering recursively at every node.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`root = 5
left = 2
right = 8
order = "in"
Output = [2, 5, 8]`}],r=[{args:[5,2,8,"in"],want:[2,5,8]},{args:[5,2,8,"post"],want:[2,8,5]},{args:[5,2,8,"pre"],want:[5,2,8]}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
