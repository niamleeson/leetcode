const e="A binary tree is either null or [value, left subtree, right subtree]. Return the value on a nonempty tree’s root.\n\n**Examples**\n\n```text\ntree = [4, [2, null, [3, null, null]], [7, null, null]]\nOutput = 4\n```\n\n```text\ntree = [-1, null, null]\nOutput = -1\n```",t=[{title:"Read the root label",intuition:"The outermost record belongs to the root.",approach:"Read the first field of the outermost node.",hints:["Which field stores a node’s own label?"],code:`function solve(tree) {
    return tree[0];
}`,pythonCode:`def solve(tree):
    return tree[0]`,englishPseudocode:{javascript:`FUNCTION read the root label
    Read the label at the root
    Return that label`,python:`FUNCTION read the root label
    Read the label at the root
    Return that label`},walkthrough:"The outer record is [4, left, right]. Its own label is 4. Return 4.",pythonWalkthrough:"The outer record is [4, left, right]. Its own label is 4. Return 4.",explanation:"The children are separate records; reading the root label needs no descent.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`tree = [4, [2, null, [3, null, null]], [7, null, null]]
Output = 4`}],l=[{args:[[4,[2,null,[3,null,null]],[7,null,null]]],want:4},{args:[[-1,null,null]],want:-1}],n={descriptionMarkdown:e,solutions:t,cases:l};export{l as cases,n as default,e as descriptionMarkdown,t as solutions};
