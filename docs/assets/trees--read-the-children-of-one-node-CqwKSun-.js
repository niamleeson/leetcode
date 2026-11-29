const n="Given [value,left,right], return the child values in left-to-right order, omitting missing children. Each child uses the same nested representation.\n\n**Examples**\n\n```text\nnode = [5, [2, null, null], null]\nOutput = [2]\n```\n\n```text\nnode = [7, null, null]\nOutput = []\n```",e=[{title:"Read the children of one node",intuition:"A leaf still has a value even though both child references are empty.",approach:"Visit the two branch references in order and read the value of each existing child.",hints:["Look at the root of each child only."],code:`function solve(node) {
    let children = [];
    for (const branch of [node[1], node[2]]) {
        if (branch !== null) {
            children.push(branch[0]);
        }
    }
    return children;
}`,pythonCode:`def solve(node):
    children = []
    for branch in [node[1], node[2]]:
        if branch is not None:
            children.append(branch[0])
    return children`,englishPseudocode:{javascript:`FUNCTION read immediate children
    Inspect the left branch and then the right branch
    For each existing child, record its root value
    Return the child values`,python:`FUNCTION read immediate children
    Inspect the left branch and then the right branch
    For each existing child, record its root value
    Return the child values`},walkthrough:`1. Root 5 has a left child 2 and no right child.
2. Record 2 and skip the missing branch.
3. Return [2].`,pythonWalkthrough:`1. Root 5 has a left child 2 and no right child.
2. Record 2 and skip the missing branch.
3. Return [2].`,explanation:"Descending again would visit grandchildren, which are outside this single-node task.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`node = [5, [2, null, null], null]
Output = [2]`}],t=[{args:[[5,[2,null,null],null]],want:[2]},{args:[[7,null,null]],want:[]}],i={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,i as default,n as descriptionMarkdown,e as solutions};
