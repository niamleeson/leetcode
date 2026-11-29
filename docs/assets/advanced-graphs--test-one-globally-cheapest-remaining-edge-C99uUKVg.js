const e=`A forest is represented by a group label per vertex. You are given the next edge in ascending weight order, from a to b. Return true if accepting it would connect two groups, or false if it would complete a cycle.

**Examples**

\`\`\`text
groups = [0, 0, 2, 2, 4]
a = 1
b = 3
Output = true
\`\`\`

\`\`\`text
groups = [0, 0, 2]
a = 0
b = 1
Output = false
\`\`\``,t=[{title:"Test one globally cheapest remaining edge",intuition:"A growing forest may have several separate trees. Either endpoint may be far from the first vertex; only the two endpoint groups matter.",approach:"Look up each endpoint’s component and accept the candidate only if the labels differ.",hints:["Can the next edge be useful even when neither endpoint is the vertex where you started?"],code:`function solve(groups, a, b) {
    return groups[a] !== groups[b];
}`,pythonCode:`def solve(groups, a, b):
    return groups[a] != groups[b]`,englishPseudocode:{javascript:`FUNCTION test one globally cheapest remaining edge
    Read the group of the first endpoint
    Compare it with the second endpoint’s group
    Return whether these are still different trees`,python:`FUNCTION test one globally cheapest remaining edge
    Read the group of the first endpoint
    Compare it with the second endpoint’s group
    Return whether these are still different trees`},walkthrough:`In groups [0,0,2,2,4], the next edge joins vertices 1 and 3.
Their labels are 0 and 2. They belong to different trees even though neither is a group representative.
Return true.`,pythonWalkthrough:`In groups [0,0,2,2,4], the next edge joins vertices 1 and 3.
Their labels are 0 and 2. They belong to different trees even though neither is a group representative.
Return true.`,explanation:"Kruskal inspects edges in global cost order and accepts the cheapest remaining one that connects separate components. A path search and a root lookup are two ways to test the same condition.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`groups = [0, 0, 2, 2, 4]
a = 1
b = 3
Output = true`}],n=[{args:[[0,0,2,2,4],1,3],want:!0},{args:[[0,0,2],0,1],want:!1}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
