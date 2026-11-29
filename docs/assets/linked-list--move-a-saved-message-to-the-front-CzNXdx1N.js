const e=`Messages form one nonempty chain with head and successor array links. A valid node prev comes immediately before the message to move. The chosen message is not already the head. Move that one message to the beginning, preserve the order of all others, and return [new head,links]. The end marker is −1.

**Examples**

\`\`\`text
links = [1, 2, 3, -1]
head = 0
prev = 1
Output = [2, [1, 3, 0, -1]]
\`\`\`

\`\`\`text
links = [1, -1]
head = 0
prev = 0
Output = [1, [-1, 0]]
\`\`\``,n=[{title:"Move a saved message to the front",intuition:"First removing the chosen node preserves the rest of its old chain. Pointing it at the old head then makes it the new front without a cycle.",approach:"Save the chosen node, bypass it at its old position, and attach it ahead of the original first message.",hints:["Which link must be read before placing the chosen message at the front?"],code:`function solve(links, head, prev) {
    const chosen = links[prev];
    links[prev] = links[chosen];
    links[chosen] = head;
    return [chosen, links];
}`,pythonCode:`def solve(links, head, prev):
    chosen = links[prev]
    links[prev] = links[chosen]
    links[chosen] = head
    return [chosen, links]`,englishPseudocode:{javascript:`FUNCTION move a saved message to the front
    Read the chosen message after the given predecessor
    Bypass it by linking the predecessor to its successor
    Point the chosen message at the old first message
    Return it as the new head along with the changed links`,python:`FUNCTION move a saved message to the front
    Read the chosen message after the given predecessor
    Bypass it by linking the predecessor to its successor
    Point the chosen message at the old first message
    Return it as the new head along with the changed links`},walkthrough:`1. Chain 0 → 1 → 2 → 3, head 0, predecessor 1. Choose node 2.
2. Link node 1 to 3. Link node 2 to old head 0.
3. The chain is now 2 → 0 → 1 → 3. Return [2,[1,3,0,-1]].`,pythonWalkthrough:`1. Chain 0 → 1 → 2 → 3, head 0, predecessor 1. Choose node 2.
2. Link node 1 to 3. Link node 2 to old head 0.
3. The chain is now 2 → 0 → 1 → 3. Return [2,[1,3,0,-1]].`,explanation:"Saving the chosen identity before bypassing it lets removal and front insertion compose without scanning for the node again.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`links = [1, 2, 3, -1]
head = 0
prev = 1
Output = [2, [1, 3, 0, -1]]`}],s=[{args:[[1,2,3,-1],0,1],want:[2,[1,3,0,-1]]},{args:[[1,-1],0,0],want:[1,[-1,0]]}],t={descriptionMarkdown:e,solutions:n,cases:s};export{s as cases,t as default,e as descriptionMarkdown,n as solutions};
