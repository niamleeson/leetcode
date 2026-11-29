const e=`links contains one singly linked chain that visits every node exactly once and ends at -1. head is the first node, or -1 for the empty chain. Return the new successor array after reversing every link.

**Examples**

\`\`\`text
links = [2, -1, 1]
head = 0
Output = [-1, 2, 0]
\`\`\`

\`\`\`text
links = []
head = -1
Output = []
\`\`\``,n=[{title:"Reverse all arrows in a tiny chain",intuition:"Before turning an arrow around, save the old successor so you can still reach the unprocessed chain.",approach:"Copy the links. Carry the last reversed node, redirect the current arrow toward it, and advance along the saved link.",hints:["Which link would you lose if you rewrote it too soon?"],code:`function solve(links, head) {
    const reversed = links.slice();
    let prev = -1;
    let node = head;
    while (node !== -1) {
        const next = reversed[node];
        reversed[node] = prev;
        prev = node;
        node = next;
    }
    return reversed;
}`,pythonCode:`def solve(links, head):
    reversed_links = links.copy()
    prev = -1
    node = head
    while node != -1:
        following = reversed_links[node]
        reversed_links[node] = prev
        prev = node
        node = following
    return reversed_links`,englishPseudocode:{javascript:`FUNCTION reverse all arrows in a tiny chain
    Copy the links and begin with an empty reversed prefix
    Start at the given head
    While a node remains:
        Remember the next unprocessed node
        Turn the current arrow toward the head of the reversed prefix
        Make this node the head of that prefix
        Continue from the remembered next node
    Return the updated links`,python:`FUNCTION reverse all arrows in a tiny chain
    Copy the links and begin with an empty reversed prefix
    Start at the given head
    While a node remains:
        Remember the next unprocessed node
        Turn the current arrow toward the head of the reversed prefix
        Make this node the head of that prefix
        Continue from the remembered next node
    Return the updated links`},walkthrough:`1. With links [2, -1, 1] and head 0, the chain is 0 → 2 → 1.
2. At 0, save 2 and point 0 to -1.
3. At 2, save 1 and point 2 to 0.
4. At 1, save -1 and point 1 to 2.
5. Return [-1, 2, 0].`,pythonWalkthrough:`1. With links [2, -1, 1] and head 0, the chain is 0 → 2 → 1.
2. At 0, save 2 and point 0 to -1.
3. At 2, save 1 and point 2 to 0.
4. At 1, save -1 and point 1 to 2.
5. Return [-1, 2, 0].`,explanation:"The reversed prefix gains one node per iteration, while the saved successor preserves the remainder.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of nodes; the returned link array is a copy"},example:`links = [2, -1, 1]
head = 0
Output = [-1, 2, 0]`}],t=[{args:[[2,-1,1],0],want:[-1,2,0]},{args:[[],-1],want:[]},{args:[[-1],0],want:[-1]}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
