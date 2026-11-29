const e='A trie stores its nodes in a list. At the current node, children maps lowercase letters to existing node IDs. nextId is the index of the next new node. Return [child ID, was created] for letter.\n\n**Examples**\n\n```text\nchildren = {"a":1}, letter = "b", nextId = 3\nOutput = [3, true]\n```\n\n```text\nchildren = {"a":1}, letter = "a", nextId = 3\nOutput = [1, false]\n```',t=[{title:"Add one missing trie branch",intuition:"Checking for a child before creating one is what lets later words reuse earlier paths.",hints:["When the given letter is already stored, should the other children affect your answer?"],approach:"Look up the letter first. Return the next node ID only when a new branch is needed.",code:`function solve(children, letter, nextId) {
    if (Object.hasOwn(children, letter)) return [children[letter], false];
    return [nextId, true];
}`,pythonCode:`def solve(children, letter, nextId):
    if letter in children:
        return [children[letter], False]
    return [nextId, True]`,walkthrough:`The node has only a→1. Search for b, which has no branch.
The next node would occupy slot 3. Return [3, true].`,pythonWalkthrough:`The node has only a→1. Search for b, which has no branch.
The next node would occupy slot 3. Return [3, true].`,explanation:"Creating a second outgoing branch for the same letter would make a shared prefix ambiguous.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{python:`FUNCTION add one missing trie branch
    If the letter has a branch, return its child and mark it as existing
    Otherwise return the next node ID and mark it as new`,javascript:`FUNCTION add one missing trie branch
    If the letter has a branch, return its child and mark it as existing
    Otherwise return the next node ID and mark it as new`},example:`children = {"a":1}, letter = "b", nextId = 3
Output = [3, true]`}],n=[{args:[{a:1},"b",3],want:[3,!0]},{args:[{a:1},"a",3],want:[1,!1]},{args:[{},"z",1],want:[1,!0]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
