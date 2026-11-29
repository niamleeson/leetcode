const n=`Save the lowercase words in a trie, then return whether query is a complete saved word. Words may be empty or share prefixes. Use up to ten words of ten letters each.

**Examples**

\`\`\`text
words = ["an", "at"]
query = "a"
Output = false
\`\`\`

\`\`\`text
words = ["an", "at"]
query = "at"
Output = true
\`\`\``,e=[{title:"Build a tiny dictionary and look up a word",intuition:"Insertion and lookup follow the same edges. Only insertion creates edges and marks word endings.",hints:["When saving at after atom, where should the new word end?"],approach:"Build the paths one word at a time, then use the finished dictionary to answer one exact lookup.",code:`function solve(words, query) {
    const nodes = [{}];
    const ends = new Set();
    for (const word of words) {
        let node = 0;
        for (const ch of word) {
            if (!Object.hasOwn(nodes[node], ch)) {
                nodes[node][ch] = nodes.length;
                nodes.push({});
            }
            node = nodes[node][ch];
        }
        ends.add(node);
    }
    let node = 0;
    for (const ch of query) {
        if (!Object.hasOwn(nodes[node], ch)) return false;
        node = nodes[node][ch];
    }
    return ends.has(node);
}`,pythonCode:`def solve(words, query):
    nodes = [{}]
    ends = set()
    for word in words:
        node = 0
        for ch in word:
            if ch not in nodes[node]:
                nodes[node][ch] = len(nodes)
                nodes.append({})
            node = nodes[node][ch]
        ends.add(node)
    node = 0
    for ch in query:
        if ch not in nodes[node]:
            return False
        node = nodes[node][ch]
    return node in ends`,walkthrough:`Save an by creating root→a→n and marking node n. Save at by reusing a and creating t below it. Mark node t.
Look up a: its branch exists, but its node has no end marker. Return false.`,pythonWalkthrough:`Save an by creating root→a→n and marking node n. Save at by reusing a and creating t below it. Mark node t.
Look up a: its branch exists, but its node has no end marker. Return false.`,explanation:"The marker distinguishes a saved word from a shared prefix. Saving the empty word marks the root.",timeComplexity:"O(W + L + Q)",spaceComplexity:"O(L + 1)",variables:{W:"number of input words",L:"total letters across the input words",Q:"query length"},englishPseudocode:{javascript:`FUNCTION build a tiny dictionary and look up a word
    Begin with a root and no saved endings
    For each word, start at the root:
        Follow each letter, creating a child only if the edge is missing
        Mark the final node as a word ending
    Follow the query from the root, returning false for any missing edge
    Return whether the reached node is a saved ending`,python:`FUNCTION build a tiny dictionary and look up a word
    Begin with a root and no saved endings
    For each word, start at the root:
        Follow each letter, creating a child only if the edge is missing
        Mark the final node as a word ending
    Follow the query from the root, returning false for any missing edge
    Return whether the reached node is a saved ending`},example:`words = ["an", "at"]
query = "a"
Output = false`}],o=[{args:[["an","at"],"a"],want:!1},{args:[["an","at"],"at"],want:!0},{args:[[""],""],want:!0}],t={descriptionMarkdown:n,solutions:e,cases:o};export{o as cases,t as default,n as descriptionMarkdown,e as solutions};
