const e=`left and right store predecessor and successor node numbers in a doubly linked list. node is an interior node between real or sentinel neighbors. Reconnect its neighbors and return [left,right]. You may leave the detached node’s own entries alone.

**Examples**

\`\`\`text
left = [-1, 0, 1]
right = [1, 2, -1]
node = 1
Output = [[-1, 0, 0], [2, 2, -1]]
\`\`\`

\`\`\`text
left = [-1, 0, 1, 2]
right = [1, 2, 3, -1]
node = 2
Output = [[-1, 0, 1, 1], [1, 3, 3, -1]]
\`\`\``,n=[{title:"Detach a node between two sentinels",intuition:"Two opposite neighbor links keep both directions of the surviving list connected.",approach:"Read both neighbors once and bridge across the removed node.",hints:["The arrows you must change belong to the neighbors."],code:`function solve(left, right, node) {
    let before = left[node];
    let after = right[node];
    right[before] = after;
    left[after] = before;
    return [left, right];
}`,pythonCode:`def solve(left, right, node):
    before = left[node]
    after = right[node]
    right[before] = after
    left[after] = before
    return [left, right]`,englishPseudocode:{javascript:`FUNCTION detach an interior node
    Save the previous and next neighbors
    Point the previous neighbor forward to the next
    Point the next neighbor backward to the previous
    Return both link tables`,python:`FUNCTION detach an interior node
    Save the previous and next neighbors
    Point the previous neighbor forward to the next
    Point the next neighbor backward to the previous
    Return both link tables`},walkthrough:`1. For the chain 0 ↔ 1 ↔ 2, remove node 1.
2. Node 0 now points forward to 2 and node 2 points back to 0.
3. Return [[-1,0,0],[2,2,-1]].`,pythonWalkthrough:`1. For the chain 0 ↔ 1 ↔ 2, remove node 1.
2. Node 0 now points forward to 2 and node 2 points back to 0.
3. Return [[-1,0,0],[2,2,-1]].`,explanation:"Sentinels provide actual neighboring nodes even at the ends of the user-visible cache.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = [-1, 0, 1]
right = [1, 2, -1]
node = 1
Output = [[-1, 0, 0], [2, 2, -1]]`}],t=[{args:[[-1,0,1],[1,2,-1],1],want:[[-1,0,0],[2,2,-1]]},{args:[[-1,0,1,2],[1,2,3,-1],2],want:[[-1,0,1,1],[1,3,3,-1]]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
