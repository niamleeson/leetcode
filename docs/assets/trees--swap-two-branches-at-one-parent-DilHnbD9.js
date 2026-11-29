const n="Given a nonempty [value,left,right] node, return the same root with its entire left and right branches exchanged. Do not change the internal order inside a branch.\n\n**Examples**\n\n```text\nnode = [4, [2, null, null], [7, null, null]]\nOutput = [4, [7, null, null], [2, null, null]]\n```\n\n```text\nnode = [1, null, null]\nOutput = [1, null, null]\n```",e=[{title:"Swap two branches at one parent",intuition:"A child reference carries its whole subtree when moved.",approach:"Build a root using the same child subtrees in opposite positions.",hints:["Swap the two references, keeping the root value."],code:`function solve(node) {
    return [node[0], node[2], node[1]];
}`,pythonCode:`def solve(node):
    return [node[0],node[2],node[1]]`,englishPseudocode:{javascript:`FUNCTION swap a root’s branches
    Keep the root value
    Make the old right branch the new left branch
    Make the old left branch the new right branch
    Return the new root`,python:`FUNCTION swap a root’s branches
    Keep the root value
    Make the old right branch the new left branch
    Make the old left branch the new right branch
    Return the new root`},walkthrough:`1. Root 4 has leaf 2 on the left and leaf 7 on the right.
2. Place 7 on the left and 2 on the right.
3. Return [4,[7,null,null],[2,null,null]].`,pythonWalkthrough:`1. Root 4 has leaf 2 on the left and leaf 7 on the right.
2. Place 7 on the left and 2 on the right.
3. Return [4,[7,null,null],[2,null,null]].`,explanation:"Inverting a whole tree repeats this operation at every connected node.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`node = [4, [2, null, null], [7, null, null]]
Output = [4, [7, null, null], [2, null, null]]`}],l=[{args:[[4,[2,null,null],[7,null,null]]],want:[4,[7,null,null],[2,null,null]]},{args:[[1,null,null]],want:[1,null,null]}],t={descriptionMarkdown:n,solutions:e,cases:l};export{l as cases,t as default,n as descriptionMarkdown,e as solutions};
