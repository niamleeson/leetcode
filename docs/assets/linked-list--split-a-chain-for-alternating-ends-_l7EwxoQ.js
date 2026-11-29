const e=`For a nonempty chain with head and successor array links, split it in place so the first half has the same number of nodes as the second or one extra. Return [second head, updated links]. Node −1 is null.

**Examples**

\`\`\`text
links = [1, 2, 3, 4, -1]
head = 0
Output = [3, [1, 2, -1, 4, -1]]
\`\`\`

\`\`\`text
links = [1, 2, 3, -1]
head = 0
Output = [2, [1, -1, 3, -1]]
\`\`\``,n=[{title:"Split a chain for alternating ends",intuition:"Stopping before the fast walker would fall off on a two-hop move leaves the slow walker at the final node of the longer-or-equal first half.",approach:"Advance slow once for each pair of fast hops. Preserve the next head before breaking the link.",hints:["Which original link must disappear so the two halves no longer overlap?"],code:`function solve(links, head) {
    let slow = head;
    let fast = head;
    while (links[fast] !== -1 && links[links[fast]] !== -1) {
        slow = links[slow];
        fast = links[links[fast]];
    }
    const second = links[slow];
    links[slow] = -1;
    return [second, links];
}`,pythonCode:`def solve(links, head):
    slow = fast = head
    while links[fast] != -1 and links[links[fast]] != -1:
        slow = links[slow]
        fast = links[links[fast]]
    second = links[slow]
    links[slow] = -1
    return [second, links]`,englishPseudocode:{javascript:`FUNCTION split a chain for alternating ends
    Start both walkers at the head
    While the faster walker can take two more links:
        Move the slower walker one link and the faster walker two
    Save the next node after the slower walker as the second head
    Cut that link and return the saved head and updated chain`,python:`FUNCTION split a chain for alternating ends
    Start both walkers at the head
    While the faster walker can take two more links:
        Move the slower walker one link and the faster walker two
    Save the next node after the slower walker as the second head
    Cut that link and return the saved head and updated chain`},walkthrough:`1. Links [1,2,3,4,-1] start at 0. Move (slow,fast) from (0,0) to (1,2), then (2,4).
2. Fast has no two-hop move. Save slow’s successor 3, then replace link 2 with −1.
3. Return [3,[1,2,-1,4,-1]]. The separate chains have three and two nodes.`,pythonWalkthrough:`1. Links [1,2,3,4,-1] start at 0. Move (slow,fast) from (0,0) to (1,2), then (2,4).
2. Fast has no two-hop move. Save slow’s successor 3, then replace link 2 with −1.
3. Return [3,[1,2,-1,4,-1]]. The separate chains have three and two nodes.`,explanation:"Reversing the second chain and weaving its heads with the first gives the outside-in reorder.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of reachable nodes"},example:`links = [1, 2, 3, 4, -1]
head = 0
Output = [3, [1, 2, -1, 4, -1]]`}],t=[{args:[[1,2,3,4,-1],0],want:[3,[1,2,-1,4,-1]]},{args:[[1,2,3,-1],0],want:[2,[1,-1,3,-1]]},{args:[[-1],0],want:[-1,[-1]]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
