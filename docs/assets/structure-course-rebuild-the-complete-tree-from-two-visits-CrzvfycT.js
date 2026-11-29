const e=`Preorder and inorder are valid traversals of the same binary tree with distinct labels. Return the tree in [value, left, right] form, with null for an empty child.

**Examples**

\`\`\`text
preorder = [4, 2, 3, 7]
inorder = [2, 3, 4, 7]
Output = [4, [2, null, [3, null, null]], [7, null, null]]
\`\`\`

\`\`\`text
preorder = []
inorder = []
Output = null
\`\`\``,n=[{title:"Rebuild the complete tree from two visits",intuition:"Preorder chooses each new root. Its position in inorder separates the two child groups.",approach:"Share one preorder cursor between recursive calls and use indexed inorder positions.",hints:["Which traversal supplies the next root after you finish building its left child?"],code:`function solve(preorder, inorder) {
    const position = new Map(inorder.map((v, i) => [v, i]));
    let next = 0;
    function build(lo, hi) {
        if (lo >= hi) return null;
        const value = preorder[next++];
        const middle = position.get(value);
        const left = build(lo, middle);
        const right = build(middle + 1, hi);
        return [value, left, right];
    }
    return build(0, inorder.length);
}`,pythonCode:`def solve(preorder, inorder):
    position = {value: i for i, value in enumerate(inorder)}
    next_root = 0
    def build(lo, hi):
        nonlocal next_root
        if lo >= hi:
            return None
        value = preorder[next_root]
        next_root += 1
        middle = position[value]
        left = build(lo, middle)
        right = build(middle + 1, hi)
        return [value, left, right]
    return build(0, len(inorder))`,englishPseudocode:{javascript:`FUNCTION rebuild the complete tree from two visits
    Remember where each label appears in inorder
    FUNCTION build within an inorder range:
        An empty range is a missing child
        Consume the next preorder root
        Build its left and right children from the ranges on the two sides
        Return the parent and those children
    Build the whole inorder range`,python:`FUNCTION rebuild the complete tree from two visits
    Remember where each label appears in inorder
    FUNCTION build within an inorder range:
        An empty range is a missing child
        Consume the next preorder root
        Build its left and right children from the ranges on the two sides
        Return the parent and those children
    Build the whole inorder range`},walkthrough:"Preorder starts with 4. In inorder [2, 3, 4, 7], its left range is [2, 3] and right range [7]. Consume 2 for the left root, then 3 for its right child. Consume 7 for the right root. All other child ranges are empty.",pythonWalkthrough:"Preorder starts with 4. In inorder [2, 3, 4, 7], its left range is [2, 3] and right range [7]. Consume 2 for the left root, then 3 for its right child. Consume 7 for the right root. All other child ranges are empty.",explanation:"Preorder lists the complete left subtree before any node on the right, so advancing one shared cursor is sufficient.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of nodes, each of which has a position entry"},example:`preorder = [4, 2, 3, 7]
inorder = [2, 3, 4, 7]
Output = [4, [2, null, [3, null, null]], [7, null, null]]`}],r=[{args:[[4,2,3,7],[2,3,4,7]],want:[4,[2,null,[3,null,null]],[7,null,null]]},{args:[[],[]],want:null}],t={descriptionMarkdown:e,solutions:n,cases:r};export{r as cases,t as default,e as descriptionMarkdown,n as solutions};
