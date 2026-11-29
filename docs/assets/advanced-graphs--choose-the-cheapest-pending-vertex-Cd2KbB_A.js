const e="Pending candidates are [cost, vertex] pairs in arrival order. Return the vertex of the cheapest candidate, breaking ties by earliest arrival. The list is nonempty.\n\n**Examples**\n\n```text\npending = [[8, 2], [3, 1], [3, 4]]\nOutput = 1\n```\n\n```text\npending = [[0, 7]]\nOutput = 7\n```",n=[{title:"Choose the cheapest pending vertex",intuition:"With nonnegative edge weights, a longer unfinished path cannot come back with a lower cost by adding edges.",approach:"Scan for the lowest recorded cost, keeping the first entry on ties.",hints:["Which pending cost can safely be expanded first?"],code:`function solve(pending) {
    let best = pending[0];
    for (const entry of pending) {
        if (entry[0] < best[0]) best = entry;
    }
    return best[1];
}`,pythonCode:`def solve(pending):
    return min(pending, key=lambda pair: pair[0])[1]`,englishPseudocode:{javascript:`FUNCTION choose the cheapest pending vertex
    Begin with the first candidate
    Inspect each pending candidate:
        Replace the choice only for a strictly lower cost
    Return the chosen vertex`,python:`FUNCTION choose the cheapest pending vertex
    Begin with the first candidate
    Inspect each pending candidate:
        Replace the choice only for a strictly lower cost
    Return the chosen vertex`},walkthrough:`Candidates [[8,2],[3,1],[3,4]].
Cost 3 beats 8 at vertex 1.
The tie at vertex 4 leaves the earlier choice unchanged.
Return 1.`,pythonWalkthrough:`Candidates [[8,2],[3,1],[3,4]].
Cost 3 beats 8 at vertex 1.
The tie at vertex 4 leaves the earlier choice unchanged.
Return 1.`,explanation:"Dijkstra’s algorithm can use a min-heap to make this choice repeatedly without scanning all pending candidates.",timeComplexity:"O(P)",spaceComplexity:"O(1)",variables:{P:"number of pending candidates"},example:`pending = [[8, 2], [3, 1], [3, 4]]
Output = 1`}],t=[{args:[[[8,2],[3,1],[3,4]]],want:1},{args:[[[0,7]]],want:7}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
