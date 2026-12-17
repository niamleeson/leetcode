const e=`An original root-to-parent path is supplied as node IDs and a string of their letters in the same order. The path is nonempty. Write \`solve(nodes, letters, target)\` to choose the parent for a new child labeled target. Use the nearest matching ancestor if one exists. Otherwise keep the last node, the original parent.

**Examples**

\`\`\`text
nodes = [0,5,8,3]
letters = "abac"
target = "a"
Output = 8
\`\`\`

\`\`\`text
nodes = [0,5,8,3]
letters = "abac"
target = "z"
Output = 3
\`\`\``,t={question:"Which end of the path contains the nearest ancestor? What should happen when the letter is absent?",answer:"Start at the original parent and move toward the root. The first match is nearest. With no match, the original edge survives."},n=[{title:"Find a matching ancestor on a path",intuition:"Original ancestry is represented explicitly by this path. Searching from its end examines candidates in increasing distance.",approach:"Walk backward through the letters, return the corresponding node at the first match, or return the original parent.",hints:["Would a matching node on a sibling branch count?","Could a match at the root beat a nearer match?"],explanation:"The input lists exactly the eligible ancestors. Scanning backward returns the closest eligible node and the fallback handles an unseen letter.",code:`function solve(nodes, letters, target) {
    for (let i = nodes.length - 1; i >= 0; i--) {
        if (letters[i] === target) return nodes[i];
    }
    return nodes[nodes.length - 1];
}`,pythonCode:`def solve(nodes, letters, target):
    for i in range(len(nodes) - 1, -1, -1):
        if letters[i] == target:
            return nodes[i]
    return nodes[-1]`,englishPseudocode:{javascript:`FUNCTION find a matching ancestor on a path
    Visit path positions from the parent toward the root
        Return the node at the first matching letter
    Return the original parent if there was no match`,python:`FUNCTION find a matching ancestor on a path
    Visit path positions from the parent toward the root
        Return the node at the first matching letter
    Return the original parent if there was no match`},walkthrough:`1. The path [0, 5, 8, 3] has letters abac. For target a, node 3 has c, so move one step up.
2. Node 8 has a. Return 8 immediately, even though node 0 also has a.`,pythonWalkthrough:`1. The path [0, 5, 8, 3] has letters abac. For target a, node 3 has c, so move one step up.
2. Node 8 has a. Return 8 immediately, even though node 0 also has a.`,timeComplexity:"O(h)",spaceComplexity:"O(1)",variables:{h:"number of ancestors on this path"},example:`nodes = [0,5,8,3]
letters = "abac"
target = "a"
Output = 8`}],a=[{args:[[0,5,8,3],"abac","a"],want:8},{args:[[0,5,8,3],"abac","z"],want:3},{args:[[0],"b","b"],want:0}],o={descriptionMarkdown:e,designCheck:t,solutions:n,cases:a};export{a as cases,o as default,e as descriptionMarkdown,t as designCheck,n as solutions};
