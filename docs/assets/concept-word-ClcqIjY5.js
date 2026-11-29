const e=`A trie has root zero and a lowercase-letter branch map at each node. ends marks the nodes where complete words finish. Return whether word was saved. A complete path can be just the beginning of a longer word.

**Examples**

\`\`\`text
nodes = [{"a": 1}, {"b": 2}, {}]
ends = [false, false, true]
word = "a"
Output = false
\`\`\`

\`\`\`text
nodes = [{"a": 1}, {"b": 2}, {}]
ends = [false, false, true]
word = "ab"
Output = true
\`\`\``,n=[{title:"Does the path end at a saved word?",intuition:"A complete word needs both a path and an end marker.",approach:"Walk the query from the root, then inspect the end marker at the node where the walk finishes.",hints:["If only cat was saved, what should a search for ca return?"],code:`function solve(nodes, ends, word) {
    let node = 0;
    for (const letter of word) {
        node = nodes[node][letter];
        if (node === undefined) return false;
    }
    return ends[node];
}`,pythonCode:`def solve(nodes, ends, word):
    node = 0
    for letter in word:
        if letter not in nodes[node]:
            return False
        node = nodes[node][letter]
    return ends[node]`,englishPseudocode:{javascript:`FUNCTION does the path end at a saved word?
    Start at the root
    For each letter:
        If you cannot follow it, return false
        Move to its child
    Return whether the final node marks a saved word`,python:`FUNCTION does the path end at a saved word?
    Start at the root
    For each letter:
        If you cannot follow it, return false
        Move to its child
    Return whether the final node marks a saved word`},walkthrough:`With only ab saved, search for a.
The root has branch a to node 1. All search letters have been read.
Node 1 has no end marker because the saved word continues. Return false.`,pythonWalkthrough:`With only ab saved, search for a.
The root has branch a to node 1. All search letters have been read.
Node 1 has no end marker because the saved word continues. Return false.`,explanation:"The end marker distinguishes a stored word from a path that merely reaches its prefix.",timeComplexity:"O(L)",spaceComplexity:"O(1)",variables:{L:"number of letters in the query"},example:`nodes = [{"a": 1}, {"b": 2}, {}]
ends = [false, false, true]
word = "a"
Output = false`}],t=[{args:[[{a:1},{b:2},{}],[!1,!1,!0],"a"],want:!1},{args:[[{a:1},{b:2},{}],[!1,!1,!0],"ab"],want:!0},{args:[[{}],[!0],""],want:!0}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
