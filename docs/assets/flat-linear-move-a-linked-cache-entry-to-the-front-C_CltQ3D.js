const e=`A doubly linked list has head sentinel 0 and a distinct tail sentinel. Every real node is present once. Move the given real node immediately after the head without changing other entries’ order. Return [prev, following], using -1 for absent links.

**Examples**

\`\`\`text
prev = [-1, 0, 1, 2]
following = [1, 2, 3, -1]
node = 2
Output = [[-1, 2, 0, 1], [2, 3, 1, -1]]
\`\`\`

\`\`\`text
prev = [-1, 0, 1]
following = [1, 2, -1]
node = 1
Output = [[-1, 0, 1], [1, 2, -1]]
\`\`\``,n=[{args:[[-1,0,1,2],[1,2,3,-1],2],want:[[-1,2,0,1],[2,3,1,-1]]},{args:[[-1,0,1],[1,2,-1],1],want:[[-1,0,1],[1,2,-1]]}],t=[{title:"Move a linked cache entry to the front",intuition:"Detaching a node first opens up its old neighbors. Read the new front after detaching so an already-front node also works.",approach:"Find the accessed node’s two neighbors. Join those neighbors in both directions. Read the first node remaining after the head. Insert the accessed node between the head and that first node, updating both forward and backward links. Return both neighbor arrays.",hints:["What would happen if you saved the old first node before detaching and it was the accessed node itself?"],code:`function solve(prev, following, node) {
    let left = prev[node];
    let right = following[node];
    following[left] = right;
    prev[right] = left;
    let first = following[0];
    following[0] = node;
    prev[node] = 0;
    following[node] = first;
    prev[first] = node;
    return [prev, following];
}`,pythonCode:`def solve(prev, following, node):
    left = prev[node]
    right = following[node]
    following[left] = right
    prev[right] = left
    first = following[0]
    following[0] = node
    prev[node] = 0
    following[node] = first
    prev[first] = node
    return [prev, following]`,englishPseudocode:{javascript:`FUNCTION move a linked cache entry to the front
    Find the accessed node’s two neighbors
    Join those neighbors in both directions
    Read the first node remaining after the head
    Insert the accessed node between the head and that first node, updating both forward and backward links
    Return both neighbor arrays`,python:`FUNCTION move a linked cache entry to the front
    Find the accessed node’s two neighbors
    Join those neighbors in both directions
    Read the first node remaining after the head
    Insert the accessed node between the head and that first node, updating both forward and backward links
    Return both neighbor arrays`},walkthrough:`1. In 0 ↔ 1 ↔ 2 ↔ 3, move node 2 to the front. Join 1 and 3 in both directions.
2. The remaining first node is 1. Link 0 to 2, then 2 to 1, in both directions.
3. The new order is 0 ↔ 2 ↔ 1 ↔ 3. Return [[-1,2,0,1],[2,3,1,-1]].`,pythonWalkthrough:`1. In 0 ↔ 1 ↔ 2 ↔ 3, move node 2 to the front. Join 1 and 3 in both directions.
2. The remaining first node is 1. Link 0 to 2, then 2 to 1, in both directions.
3. The new order is 0 ↔ 2 ↔ 1 ↔ 3. Return [[-1,2,0,1],[2,3,1,-1]].`,explanation:"The two sentinels give every real node a neighbor on both sides, even when it was first or last.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`prev = [-1, 0, 1, 2]
following = [1, 2, 3, -1]
node = 2
Output = [[-1, 2, 0, 1], [2, 3, 1, -1]]`}],o={descriptionMarkdown:e,cases:n,solutions:t};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
