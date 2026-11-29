const e=`Parent lists the parent index of each node in one rooted tree, with -1 at the root. Given valid starting nodes a and b, return their deepest shared ancestor, counting each node as its own ancestor.

**Examples**

\`\`\`text
parent = [-1, 0, 0, 1, 1]
a = 3
b = 4
Output = 1
\`\`\`

\`\`\`text
parent = [-1, 0, 0]
a = 1
b = 2
Output = 0
\`\`\``,n=[{title:"Walk from two nodes to their lowest common ancestor",intuition:"The parent array supplies the same two upward paths one node at a time.",hints:["Which path can you save before climbing the other?"],approach:"Mark a and its ancestors. Walk upward from b until reaching a marked node.",explanation:"Ancestors higher than the first meeting are shared too, but are farther from the starting nodes.",code:`function solve(parent, a, b) {
    const seen = new Set();
    while (a !== -1) {
        seen.add(a);
        a = parent[a];
    }
    while (!seen.has(b)) {
        b = parent[b];
    }
    return b;
}`,pythonCode:`def solve(parent, a, b):
    seen = set()
    while a != -1:
        seen.add(a)
        a = parent[a]
    while b not in seen:
        b = parent[b]
    return b`,englishPseudocode:{javascript:`FUNCTION walk from two nodes to their lowest common ancestor
    Mark the first node and each ancestor along its path to the root.
    Climb from the second node while its current node is unmarked.
    Return the first marked node reached.`,python:`FUNCTION walk from two nodes to their lowest common ancestor
    Mark the first node and each ancestor along its path to the root.
    Climb from the second node while its current node is unmarked.
    Return the first marked node reached.`},walkthrough:`Begin at 3. Mark 3, then parent 1, then root 0.
From 4, no mark is present. Climb to 1.
Node 1 is marked. Return 1.`,pythonWalkthrough:`Begin at 3. Mark 3, then parent 1, then root 0.
From 4, no mark is present. Climb to 1.
Node 1 is marked. Return 1.`,timeComplexity:"O(H)",spaceComplexity:"O(H)",variables:{H:"Maximum number of nodes on a path to the root."},example:`parent = [-1, 0, 0, 1, 1]
a = 3
b = 4
Output = 1`}],t=[{args:[[-1,0,0,1,1],3,4],want:1},{args:[[-1,0,0],1,2],want:0},{args:[[-1,0],1,1],want:1}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
