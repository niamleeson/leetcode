const e=`A triangle has one edge per pair of vertices. Costs are listed in original edge-ID order 0, 1, 2. One edge ID is forbidden. Return the cost of the cheapest spanning tree that avoids it.

**Examples**

\`\`\`text
weights = [7, 2, 4]
closed = 1
Output = 11
\`\`\`

\`\`\`text
weights = [7, 2, 4]
closed = 0
Output = 6
\`\`\`

\`\`\`text
weights = [3, 3, 3]
closed = 2
Output = 6
\`\`\``,t=[{title:"Finish a three-vertex tree with one closed link",intuition:"Closing one edge in a triangle leaves a connected two-edge path. Both remaining edges are required to span its three vertices.",approach:"Ignore the closed edge ID and add the costs of the two edges left in the triangle.",hints:["A banned edge stays unavailable for the entire scan."],code:`function solve(weights, closed) {
    let total = 0;
    for (let i = 0; i < 3; i++) {
        if (i !== closed) {
            total += weights[i];
        }
    }
    return total;
}`,pythonCode:`def solve(weights, closed):
    total = 0
    for i in range(3):
        if i != closed:
            total += weights[i]
    return total`,englishPseudocode:{javascript:`FUNCTION finish a three-vertex tree with one closed link
    Begin with no chosen cost
    Visit every original edge ID
        Skip the closed ID and add each permitted edge’s weight
    Return the cost of the resulting path`,python:`FUNCTION finish a three-vertex tree with one closed link
    Begin with no chosen cost
    Visit every original edge ID
        Skip the closed ID and add each permitted edge’s weight
    Return the cost of the resulting path`},walkthrough:`Weights [7,2,4] have original IDs 0, 1, 2. Close ID 1, the weight-2 edge.
Keep weight 7 from ID 0 and weight 4 from ID 2.
Return 11. The unrestricted tree would have cost 6.`,pythonWalkthrough:`Weights [7,2,4] have original IDs 0, 1, 2. Close ID 1, the weight-2 edge.
Keep weight 7 from ID 0 and weight 4 from ID 2.
Return 11. The unrestricted tree would have cost 6.`,explanation:"For larger graphs, exclusion may disconnect the graph or raise its minimum cost. Either outcome identifies an edge used by every minimum tree.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`weights = [7, 2, 4]
closed = 1
Output = 11`}],n=[{args:[[7,2,4],1],want:11},{args:[[7,2,4],0],want:6},{args:[[3,3,3],2],want:6}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
