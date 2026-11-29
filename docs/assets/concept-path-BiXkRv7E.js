const e=`Node zero is the root of a trie. Each entry in nodes maps lowercase letters to child node numbers. Return the node reached by spelling prefix, or −1 if the path breaks. An empty prefix ends at the root.

**Examples**

\`\`\`text
nodes = [{"a": 1}, {"b": 2}, {}]
prefix = "ab"
Output = 2
\`\`\`

\`\`\`text
nodes = [{"a": 1}, {}]
prefix = "ac"
Output = -1
\`\`\``,t=[{title:"Follow a short prefix",intuition:"Each successful step consumes one letter. A missing branch rules out every word continuing with that prefix.",approach:"Follow one labeled branch per letter from node zero, stopping immediately if a branch is absent.",hints:["Where are you before reading the first letter?"],code:`function solve(nodes, prefix) {
    let node = 0;
    for (const letter of prefix) {
        node = nodes[node][letter];
        if (node === undefined) return -1;
    }
    return node;
}`,pythonCode:`def solve(nodes, prefix):
    node = 0
    for letter in prefix:
        if letter not in nodes[node]:
            return -1
        node = nodes[node][letter]
    return node`,englishPseudocode:{javascript:`FUNCTION follow a short prefix
    Start at the root
    For each letter in the prefix:
        If its branch is missing, report that the path breaks
        Follow the branch to its child
    Return the last node reached`,python:`FUNCTION follow a short prefix
    Start at the root
    For each letter in the prefix:
        If its branch is missing, report that the path breaks
        Follow the branch to its child
    Return the last node reached`},walkthrough:`For the prefix ab, start at node 0.
At node 0, a leads to 1. At node 1, b leads to 2.
The prefix is finished. Return 2.`,pythonWalkthrough:`For the prefix ab, start at node 0.
At node 0, a leads to 1. At node 1, b leads to 2.
The prefix is finished. Return 2.`,explanation:"After each step the node represents every saved word beginning with the prefix read so far.",timeComplexity:"O(L)",spaceComplexity:"O(1)",variables:{L:"number of letters in the prefix"},example:`nodes = [{"a": 1}, {"b": 2}, {}]
prefix = "ab"
Output = 2`}],n=[{args:[[{a:1},{b:2},{}],"ab"],want:2},{args:[[{a:1},{}],"ac"],want:-1},{args:[[{}],""],want:0}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
