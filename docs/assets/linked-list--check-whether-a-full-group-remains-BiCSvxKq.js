const e=`Given an acyclic chain, a head node and a positive k, return true if at least k nodes remain. Use -1 for the end.

**Examples**

\`\`\`text
links = [1, 2, -1]
head = 1
k = 2
Output = true
\`\`\`

\`\`\`text
links = [1, 2, -1]
head = 1
k = 3
Output = false
\`\`\``,n=[{title:"Check whether a full group remains",intuition:"A partial last group must remain in its original order.",approach:"Walk up to k nodes and stop as soon as the chain ends.",hints:["Verify membership before writing a single link."],code:`function solve(links, head, k) {
    let node = head;
    for (let seen = 0; seen < k; seen++) {
        if (node === -1) {
            return false;
        }
        node = links[node];
    }
    return true;
}`,pythonCode:`def solve(links, head, k):
    node = head
    for seen in range(k):
        if node == -1:
            return False
        node = links[node]
    return True`,englishPseudocode:{javascript:`FUNCTION test a group before reversing
    Start at its first node
    For each required group member:
        If the chain already ended, return false
        Otherwise move past this member
    Return true once the group is complete`,python:`FUNCTION test a group before reversing
    Start at its first node
    For each required group member:
        If the chain already ended, return false
        Otherwise move past this member
    Return true once the group is complete`},walkthrough:`1. From head 1 in [1,2,-1], node 1 is the first member.
2. Node 2 is the second member. Two members satisfy k = 2.
3. Return true even though the next link is the end.`,pythonWalkthrough:`1. From head 1 in [1,2,-1], node 1 is the first member.
2. Node 2 is the second member. Two members satisfy k = 2.
3. Return true even though the next link is the end.`,explanation:"Testing first makes it unnecessary to undo any reversal when the final block is short.",timeComplexity:"O(K)",spaceComplexity:"O(1)",variables:{K:"Required number of nodes in one group."},example:`links = [1, 2, -1]
head = 1
k = 2
Output = true`}],t=[{args:[[1,2,-1],1,2],want:!0},{args:[[1,2,-1],1,3],want:!1}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
