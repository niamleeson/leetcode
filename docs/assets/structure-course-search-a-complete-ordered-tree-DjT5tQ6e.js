const e=`A binary tree is either null or [value, left subtree, right subtree]. All keys in a left branch are smaller than its root and all in a right branch are larger. Return whether target is present.

**Examples**

\`\`\`text
tree = [4, [2, null, [3, null, null]], [7, null, null]]
target = 3
Output = true
\`\`\`

\`\`\`text
tree = null
target = 1
Output = false
\`\`\``,t=[{title:"Search a complete ordered tree",intuition:"The search-tree ordering excludes one complete branch at each comparison.",approach:"Follow the only branch whose permitted range contains the target.",hints:["Which branch could contain a key smaller than the current one?"],code:`function solve(tree, target) {
    while (tree !== null) {
        if (tree[0] === target) return true;
        tree = target < tree[0] ? tree[1] : tree[2];
    }
    return false;
}`,pythonCode:`def solve(tree, target):
    while tree is not None:
        if tree[0] == target:
            return True
        tree = tree[1] if target < tree[0] else tree[2]
    return False`,englishPseudocode:{javascript:`FUNCTION search a complete ordered tree
    While the current node exists:
        Return true for an exact match
        Continue left for a smaller target, right for a larger one
    An empty branch means the target is absent`,python:`FUNCTION search a complete ordered tree
    While the current node exists:
        Return true for an exact match
        Continue left for a smaller target, right for a larger one
    An empty branch means the target is absent`},walkthrough:"Looking for 3 at root 4, go left. At 2 go right. Reach 3 and return true.",pythonWalkthrough:"Looking for 3 at root 4, go left. At 2 go right. Reach 3 and return true.",explanation:"Disjoint key ranges keep a discarded branch from hiding the target.",timeComplexity:"O(H)",spaceComplexity:"O(1)",variables:{H:"height of the search tree"},example:`tree = [4, [2, null, [3, null, null]], [7, null, null]]
target = 3
Output = true`}],r=[{args:[[4,[2,null,[3,null,null]],[7,null,null]],3],want:!0},{args:[null,1],want:!1}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
