const e=`The nonempty acyclic chain uses every node once. links stores successor IDs or -1. Reverse the nodes at inclusive zero-based traversal positions start through end. Return [new head, updated links]. Positions are valid.

**Examples**

\`\`\`text
links = [2, -1, 3, 1]
head = 0
start = 1
end = 2
Output = [0, [3, -1, 1, 2]]
\`\`\`

\`\`\`text
links = [-1]
head = 0
start = 0
end = 0
Output = [0, [-1]]
\`\`\``,n=[{args:[[2,-1,3,1],0,1,2],want:[0,[3,-1,1,2]]},{args:[[-1],0,0,0],want:[0,[-1]]}],t=[{title:"Reverse a marked chain segment",intuition:"The local reversal changes which node enters the segment and which one leaves. Preserve the neighbors on both sides.",approach:"Walk to the start while remembering its predecessor. Remember the first segment node as the eventual tail. For each marked position. Connect the segment tail to the first unmarked successor. Connect the predecessor to the new segment head, or replace the chain head if there was no predecessor. Return the head and links.",hints:["Which old segment node becomes its tail?"],code:`function solve(links, head, start, end) {
    let pred = -1;
    let node = head;
    for (let step = 0; step < start; step++) {
        pred = node;
        node = links[node];
    }
    let tail = node;
    let prev = -1;
    for (let step = 0; step < ((end - start) + 1); step++) {
        let nxt = links[node];
        links[node] = prev;
        prev = node;
        node = nxt;
    }
    links[tail] = node;
    if ((pred === -1)) {
        head = prev;
    } else {
        links[pred] = prev;
    }
    return [head, links];
}`,pythonCode:`def solve(links, head, start, end):
    pred = -1
    node = head
    for step in range(start):
        pred = node
        node = links[node]
    tail = node
    prev = -1
    for step in range(end - start + 1):
        nxt = links[node]
        links[node] = prev
        prev = node
        node = nxt
    links[tail] = node
    if pred == -1:
        head = prev
    else:
        links[pred] = prev
    return [head, links]`,englishPseudocode:{javascript:`FUNCTION reverse a marked chain segment
    Walk to the start while remembering its predecessor
    Remember the first segment node as the eventual tail
    For each marked position:
        Save its successor, reverse its arrow, and advance to the saved successor
    Connect the segment tail to the first unmarked successor
    Connect the predecessor to the new segment head, or replace the chain head if there was no predecessor
    Return the head and links`,python:`FUNCTION reverse a marked chain segment
    Walk to the start while remembering its predecessor
    Remember the first segment node as the eventual tail
    For each marked position:
        Save its successor, reverse its arrow, and advance to the saved successor
    Connect the segment tail to the first unmarked successor
    Connect the predecessor to the new segment head, or replace the chain head if there was no predecessor
    Return the head and links`},walkthrough:`1. For 0 → 2 → 3 → 1 reverse positions 1 and 2. The predecessor is 0 and the eventual tail is 2.
2. Save 3 and reverse 2’s arrow. Save 1 and reverse 3’s arrow toward 2.
3. Connect tail 2 to 1 and predecessor 0 to 3. The new chain is 0 → 3 → 2 → 1.
4. Return [0,[3,-1,1,2]].`,pythonWalkthrough:`1. For 0 → 2 → 3 → 1 reverse positions 1 and 2. The predecessor is 0 and the eventual tail is 2.
2. Save 3 and reverse 2’s arrow. Save 1 and reverse 3’s arrow toward 2.
3. Connect tail 2 to 1 and predecessor 0 to 3. The new chain is 0 → 3 → 2 → 1.
4. Return [0,[3,-1,1,2]].`,explanation:"Saving the original successor before each reversal retains the only route to the next unprocessed node.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of nodes"},example:`links = [2, -1, 3, 1]
head = 0
start = 1
end = 2
Output = [0, [3, -1, 1, 2]]`}],s={descriptionMarkdown:e,cases:n,solutions:t};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
