const e="Given the existing nodes in one level, ordered left to right, return just the values of their existing children in the next level. Nodes are [value,left,right].\n\n**Examples**\n\n```text\nlevel = [[2, null, [4, null, null]], [5, [6, null, null], null]]\nOutput = [4, 6]\n```\n\n```text\nlevel = []\nOutput = []\n```",n=[{title:"Build the next tree level",intuition:"Children of an earlier parent remain to the left of children of a later parent at the same depth.",approach:"Append existing children in parent order and child order.",hints:["Keep the current level separate from the next one."],code:`function solve(level) {
    let values = [];
    for (const node of level) {
        for (const child of [node[1], node[2]]) {
            if (child !== null) {
                values.push(child[0]);
            }
        }
    }
    return values;
}`,pythonCode:`def solve(level):
    values = []
    for node in level:
        for child in [node[1],node[2]]:
            if child is not None:
                values.append(child[0])
    return values`,englishPseudocode:{javascript:`FUNCTION collect the next level
    Visit current parents from left to right
    For each parent inspect left and then right
    Append the value of every existing child
    Return the collected values`,python:`FUNCTION collect the next level
    Visit current parents from left to right
    For each parent inspect left and then right
    Append the value of every existing child
    Return the collected values`},walkthrough:`1. Parents 2 and 5 appear left to right.
2. Node 2 contributes right child 4; node 5 contributes left child 6.
3. Return [4,6].`,pythonWalkthrough:`1. Parents 2 and 5 appear left to right.
2. Node 2 contributes right child 4; node 5 contributes left child 6.
3. Return [4,6].`,explanation:"Repeating the collection from the root gives the levels required by breadth-first traversal.",timeComplexity:"O(W)",spaceComplexity:"O(W)",variables:{W:"Number of nodes in the current level."},example:`level = [[2, null, [4, null, null]], [5, [6, null, null], null]]
Output = [4, 6]`}],t=[{args:[[[2,null,[4,null,null]],[5,[6,null,null],null]]],want:[4,6]},{args:[[]],want:[]}],l={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,l as default,e as descriptionMarkdown,n as solutions};
