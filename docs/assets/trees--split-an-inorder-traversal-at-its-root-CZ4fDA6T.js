const e=`All values are distinct and root appears in inorder. Return [left subtree values,right subtree values] preserving order.

**Examples**

\`\`\`text
inorder = [2, 4, 5, 7]
root = 5
Output = [[2, 4], [7]]
\`\`\`

\`\`\`text
inorder = [1]
root = 1
Output = [[], []]
\`\`\``,t=[{title:"Split an inorder traversal at its root",intuition:"Inorder visits every left descendant before the root and every right descendant after it.",approach:"Locate the root and split immediately before and after it.",hints:["The first preorder element identifies which value to find."],code:`function solve(inorder, root) {
    let cut = 0;
    while (inorder[cut] !== root) {
        cut += 1;
    }
    return [inorder.slice(0, cut), inorder.slice(cut + 1)];
}`,pythonCode:`def solve(inorder, root):
    cut = 0
    while inorder[cut] != root:
        cut += 1
    return [inorder[:cut],inorder[cut+1:]]`,englishPseudocode:{javascript:`FUNCTION split the inorder values
    Move to the root’s position in the inorder sequence
    Collect earlier values as the left subtree
    Collect later values as the right subtree
    Return both groups`,python:`FUNCTION split the inorder values
    Move to the root’s position in the inorder sequence
    Collect earlier values as the left subtree
    Collect later values as the right subtree
    Return both groups`},walkthrough:`1. In [2,4,5,7], root 5 appears at slot 2.
2. Everything before it is [2,4]; everything after is [7].
3. Return [[2,4],[7]].`,pythonWalkthrough:`1. In [2,4,5,7], root 5 appears at slot 2.
2. Everything before it is [2,4]; everything after is [7].
3. Return [[2,4],[7]].`,explanation:"The size of the left group also tells you how many preorder entries belong to that subtree.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of input elements."},example:`inorder = [2, 4, 5, 7]
root = 5
Output = [[2, 4], [7]]`}],r=[{args:[[2,4,5,7],5],want:[[2,4],[7]]},{args:[[1],1],want:[[],[]]}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
