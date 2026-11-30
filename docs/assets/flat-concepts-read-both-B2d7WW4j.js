const e=`Return [index, label] for every label equal to wanted, in input order. The first label has index zero.

**Examples**

\`\`\`text
labels = ["a", "b", "a"]
wanted = "a"
Output = [[0, "a"], [2, "a"]]
\`\`\`

\`\`\`text
labels = []
wanted = "z"
Output = []
\`\`\``,t=[{title:"Keep the index when reporting a match",intuition:"Looking up a matching label alone loses which copy of the label matched.",hints:["If the same label appears twice, how many positions belong in the result?"],approach:"Filter the index-and-value pairs using only the label for the decision.",code:`function solve(labels, wanted) {
    const hits = [];
    for (const [i, label] of labels.entries()) {
        if (label === wanted) hits.push([i, label]);
    }
    return hits;
}`,pythonCode:`def solve(labels, wanted):
    hits = []
    for i, label in enumerate(labels):
        if label == wanted:
            hits.append([i, label])
    return hits`,walkthrough:`For [a, b, a] seeking a, slot 0 matches, slot 1 does not and slot 2 matches.
Return [[0, a], [2, a]].`,pythonWalkthrough:`For [a, b, a] seeking a, slot 0 matches, slot 1 does not and slot 2 matches.
Return [[0, a], [2, a]].`,explanation:"Because every input position is visited, repeated values can appear at distinct output positions.",timeComplexity:"O(N + 1)",spaceComplexity:"O(K + 1)",variables:{N:"number of labels",K:"number of matching positions returned"},englishPseudocode:{javascript:`FUNCTION keep the index when reporting a match
    Read each label together with its position
        Save both values whenever the requested label matches
    Return the saved pairs in input order`,python:`FUNCTION keep the index when reporting a match
    Read each label together with its position
        Save both values whenever the requested label matches
    Return the saved pairs in input order`},example:`labels = ["a", "b", "a"]
wanted = "a"
Output = [[0, "a"], [2, "a"]]`}],a=[{args:[["a","b","a"],"a"],want:[[0,"a"],[2,"a"]]},{args:[[],"z"],want:[]},{args:[["x"],"q"],want:[]}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
