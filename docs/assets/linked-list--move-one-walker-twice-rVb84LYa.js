const e=`nextNode records successor numbers. Advance from start for at most two links, stopping at the -1 end marker. Return the final node or -1.

**Examples**

\`\`\`text
nextNode = [1, 2, -1]
start = 0
Output = 2
\`\`\`

\`\`\`text
nextNode = [-1]
start = 0
Output = -1
\`\`\``,n=[{title:"Move one walker twice",intuition:"A fast walker needs two live outgoing links to complete a two-node jump.",approach:"Move one link at a time and preserve the end marker when the chain runs out.",hints:["Check the current reference before every read."],code:`function solve(nextNode, start) {
    let node = start;
    for (let hop = 0; hop < 2; hop++) {
        if (node === -1) {
            return -1;
        }
        node = nextNode[node];
    }
    return node;
}`,pythonCode:`def solve(nextNode, start):
    node = start
    for hop in range(2):
        if node == -1:
            return -1
        node = nextNode[node]
    return node`,englishPseudocode:{javascript:`FUNCTION advance a fast walker
    Repeat for two hops:
        If already at the end, return the end marker
        Otherwise move to the successor
    Return the resulting node`,python:`FUNCTION advance a fast walker
    Repeat for two hops:
        If already at the end, return the end marker
        Otherwise move to the successor
    Return the resulting node`},walkthrough:`1. For [1,2,-1], start at node 0.
2. The first hop reaches 1 and the second reaches 2.
3. Return 2.`,pythonWalkthrough:`1. For [1,2,-1], start at node 0.
2. The first hop reaches 1 and the second reaches 2.
3. Return 2.`,explanation:"On a cycle, a walker taking two hops gains one node per round on a walker taking one.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nextNode = [1, 2, -1]
start = 0
Output = 2`}],t=[{args:[[1,2,-1],0],want:2},{args:[[-1],0],want:-1}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
