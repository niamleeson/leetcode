const e=`current is a valid node. Save its original successor, point the node back at previous, and return [saved successor, modified links]. Use -1 for no node.

**Examples**

\`\`\`text
links = [1, 2, -1]
current = 1
previous = 0
Output = [2, [1, 0, -1]]
\`\`\`

\`\`\`text
links = [-1]
current = 0
previous = -1
Output = [-1, [-1]]
\`\`\``,n=[{title:"Reverse one arrow without losing the rest",intuition:"Rewriting a link destroys the old route unless you store its destination first.",approach:"Save the successor before redirecting the current link.",hints:["Which node would become unreachable from current after the write?"],code:`function solve(links, current, previous) {
    let after = links[current];
    links[current] = previous;
    return [after, links];
}`,pythonCode:`def solve(links, current, previous):
    after = links[current]
    links[current] = previous
    return [after, links]`,englishPseudocode:{javascript:`FUNCTION reverse one link
    Remember where the current node originally led
    Aim its arrow at the previous node
    Return the next node to process and the modified links`,python:`FUNCTION reverse one link
    Remember where the current node originally led
    Aim its arrow at the previous node
    Return the next node to process and the modified links`},walkthrough:`1. Links [1,2,-1] place node 1 before node 2.
2. Save successor 2, then point node 1 back to node 0.
3. Return [2,[1,0,-1]].`,pythonWalkthrough:`1. Links [1,2,-1] place node 1 before node 2.
2. Save successor 2, then point node 1 back to node 0.
3. Return [2,[1,0,-1]].`,explanation:"For a full reversal, the current node becomes the previous node, and the saved successor becomes current.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`links = [1, 2, -1]
current = 1
previous = 0
Output = [2, [1, 0, -1]]`}],t=[{args:[[1,2,-1],1,0],want:[2,[1,0,-1]]},{args:[[-1],0,-1],want:[-1,[-1]]}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
