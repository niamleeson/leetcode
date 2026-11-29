const e=`A triangle has three distinct edges, one for each pair of vertices. Their nonnegative weights are given in original edge-ID order 0, 1, 2. Return the cost of the cheapest spanning tree required to contain edge required.

**Examples**

\`\`\`text
weights = [7, 2, 4]
required = 0
Output = 9
\`\`\`

\`\`\`text
weights = [7, 2, 4]
required = 2
Output = 6
\`\`\`

\`\`\`text
weights = [3, 3, 3]
required = 1
Output = 6
\`\`\``,t=[{title:"Finish a three-vertex tree with one required link",intuition:"Force the required edge before comparing the remaining prices. In a triangle either of the other edges then connects the final vertex.",approach:"Include the given ID first, then choose the cheaper of the triangle’s other two edges.",hints:["What must be paid before you choose the cheaper finishing edge?"],code:`function solve(weights, required) {
    let other = null;
    for (let i = 0; i < 3; i++) {
        if (i === required) {
            continue;
        }
        if (other === null || weights[i] < other) {
            other = weights[i];
        }
    }
    return weights[required] + other;
}`,pythonCode:`def solve(weights, required):
    other = None
    for i in range(3):
        if i == required:
            continue
        if other is None or weights[i] < other:
            other = weights[i]
    return weights[required] + other`,englishPseudocode:{javascript:`FUNCTION finish a three-vertex tree with one required link
    Reserve the required edge at its original ID
    Scan the other two IDs and keep their cheaper weight
    Add that price to the forced edge’s price
    Return the combined tree cost`,python:`FUNCTION finish a three-vertex tree with one required link
    Reserve the required edge at its original ID
    Scan the other two IDs and keep their cheaper weight
    Add that price to the forced edge’s price
    Return the combined tree cost`},walkthrough:`Original weights are [7,2,4]. Required ID 0 costs 7, even though it is the most expensive.
The two remaining edges cost 2 and 4; either can finish the tree. Choose 2.
Return 7 + 2 = 9.`,pythonWalkthrough:`Original weights are [7,2,4]. Required ID 0 costs 7, even though it is the most expensive.
The two remaining edges cost 2 and 4; either can finish the tree. Choose 2.
Return 7 + 2 = 9.`,explanation:"In a general graph, first connect the forced endpoints, then check remaining edges for cycles. Attach original IDs before sorting so a trial always refers to the intended edge.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`weights = [7, 2, 4]
required = 0
Output = 9`}],n=[{args:[[7,2,4],0],want:9},{args:[[7,2,4],2],want:6},{args:[[3,3,3],1],want:6}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
