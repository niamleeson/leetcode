const e=`A trie node stores its outgoing branches as an object mapping lowercase letters to child node numbers. Return the child for letter, or −1 if no branch has that label. Node numbers are nonnegative.

**Examples**

\`\`\`text
children = {"a": 1, "b": 3}
letter = "b"
Output = 3
\`\`\`

\`\`\`text
children = {}
letter = "c"
Output = -1
\`\`\``,t=[{title:"Follow one labeled branch",intuition:"At a node, the next letter determines a single branch.",approach:"Look up the requested letter in the current node’s branch map. Use −1 for a missing branch.",hints:["Can two different outgoing branches from the same node carry the same letter?"],code:`function solve(children, letter) {
    return children[letter] ?? -1;
}`,pythonCode:`def solve(children, letter):
    return children.get(letter, -1)`,englishPseudocode:{javascript:`FUNCTION follow one labeled branch
    Look for a branch labeled with the requested letter
    Return its child number if it exists, otherwise report a missing branch`,python:`FUNCTION follow one labeled branch
    Look for a branch labeled with the requested letter
    Return its child number if it exists, otherwise report a missing branch`},walkthrough:`Node zero offers a→1 and b→3. Follow b.
The b branch leads to node 3. Return 3.`,pythonWalkthrough:`Node zero offers a→1 and b→3. Follow b.
The b branch leads to node 3. Return 3.`,explanation:"Every successful lookup identifies exactly one child and consumes one letter.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`children = {"a": 1, "b": 3}
letter = "b"
Output = 3`}],n=[{args:[{a:1,b:3},"b"],want:3},{args:[{},"c"],want:-1},{args:[{a:0},"a"],want:0}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
