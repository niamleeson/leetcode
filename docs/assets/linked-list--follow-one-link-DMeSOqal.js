const t=`nextNode[i] stores the number of the next node, with -1 marking the end. Return the node reached after one hop from a valid start.

**Examples**

\`\`\`text
nextNode = [2, -1, 1]
start = 0
Output = 2
\`\`\`

\`\`\`text
nextNode = [2, -1, 1]
start = 1
Output = -1
\`\`\``,e=[{title:"Follow one link",intuition:"A physical slot identifies a node. Its stored link selects the next node in logical order.",approach:"Look up the link of the supplied node.",hints:["Read the entry at start, even if it jumps several slots."],code:`function solve(nextNode, start) {
    return nextNode[start];
}`,pythonCode:`def solve(nextNode, start):
    return nextNode[start]`,englishPseudocode:{javascript:`FUNCTION follow one node
    Read the outgoing link stored at the starting node
    Return its destination, including the end marker`,python:`FUNCTION follow one node
    Read the outgoing link stored at the starting node
    Return its destination, including the end marker`},walkthrough:`1. Links [2,-1,1] say node 0 points to 2.
2. Start at node 0 and follow its arrow.
3. Return node 2.`,pythonWalkthrough:`1. Links [2,-1,1] say node 0 points to 2.
2. Start at node 0 and follow its arrow.
3. Return node 2.`,explanation:"Repeated hops can visit nodes in a completely different order than their storage positions.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nextNode = [2, -1, 1]
start = 0
Output = 2`}],n=[{args:[[2,-1,1],0],want:2},{args:[[2,-1,1],1],want:-1}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
