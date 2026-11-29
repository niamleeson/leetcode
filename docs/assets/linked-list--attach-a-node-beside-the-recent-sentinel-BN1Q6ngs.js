const e=`prev and next record a doubly linked cache. The head sentinel has an existing successor, possibly the tail sentinel. Insert detached node after head and return [prev,next]. None of these node IDs overlap.

**Examples**

\`\`\`text
prev = [-1, 0, -1]
next = [1, -1, -1]
head = 0
node = 2
Output = [[-1, 2, 0], [2, -1, 1]]
\`\`\`

\`\`\`text
prev = [-1, 3, -1, 0]
next = [3, -1, -1, 1]
head = 0
node = 2
Output = [[-1, 3, 0, 2], [2, -1, 3, 1]]
\`\`\``,n=[{title:"Attach a node beside the recent sentinel",intuition:"Both directions between adjacent nodes must agree, including when the old neighbor is the opposite sentinel.",approach:"Preserve the previous first node. Link the inserted node between it and the head in both directions.",hints:["Which node will be lost if the head link is overwritten before you save it?"],code:`function solve(prev, next, head, node) {
    const old = next[head];
    prev[node] = head;
    next[node] = old;
    prev[old] = node;
    next[head] = node;
    return [prev, next];
}`,pythonCode:`def solve(prev, next, head, node):
    old = next[head]
    prev[node] = head
    next[node] = old
    prev[old] = node
    next[head] = node
    return [prev, next]`,englishPseudocode:{javascript:`FUNCTION attach a node beside the recent sentinel
    Save the current first node
    Set the inserted node’s two neighbors to the head and the saved node
    Make those neighbors point back at the inserted node
    Return both link arrays`,python:`FUNCTION attach a node beside the recent sentinel
    Save the current first node
    Set the inserted node’s two neighbors to the head and the saved node
    Make those neighbors point back at the inserted node
    Return both link arrays`},walkthrough:`1. Head 0 points to tail 1, and node 2 is detached. Save 1.
2. Give node 2 predecessor 0 and successor 1. Change the predecessor of 1 to 2 and the successor of 0 to 2.
3. Return [[-1,2,0],[2,-1,1]], representing 0 ↔ 2 ↔ 1.`,pythonWalkthrough:`1. Head 0 points to tail 1, and node 2 is detached. Save 1.
2. Give node 2 predecessor 0 and successor 1. Change the predecessor of 1 to 2 and the successor of 0 to 2.
3. Return [[-1,2,0],[2,-1,1]], representing 0 ↔ 2 ↔ 1.`,explanation:"After detaching a hit from its old position, this operation moves it to the recent end in constant time.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`prev = [-1, 0, -1]
next = [1, -1, -1]
head = 0
node = 2
Output = [[-1, 2, 0], [2, -1, 1]]`}],t=[{args:[[-1,0,-1],[1,-1,-1],0,2],want:[[-1,2,0],[2,-1,1]]},{args:[[-1,3,-1,0],[3,-1,-1,1],0,2],want:[[-1,3,0,2],[2,-1,3,1]]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
