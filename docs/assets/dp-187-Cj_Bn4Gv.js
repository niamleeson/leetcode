const e=`The diamond's four roads pay 2, 4, 5, and 1 on A→B, A→C, B→D, and C→D respectively. Return the highest total reward on a route to D.

roads[node] lists [neighbor, reward] pairs in a directed acyclic graph. Return null in JavaScript or None in Python if the destination is unreachable.

**Examples**

\`\`\`text
roads = [[[1, 2], [2, 4]], [[3, 5]], [[3, 1]], []]
start = 0
end = 3
Output = 7
\`\`\`

\`\`\`text
roads = [[[1, -4]], [], []]
start = 0
end = 2
Output = null
\`\`\`

\`\`\`text
roads = [[[1, -4]], []]
start = 0
end = 1
Output = -4
\`\`\``,n=[{title:"Choose the most rewarding road",intuition:"A road contributes its reward only if its child can still reach the destination. Among complete routes, keep the largest total and save it for later visits.",approach:"At each stop compare the next road’s reward plus the best reward from its destination.",hints:["A large reward on a road that never reaches D cannot finish a route."],code:`function solve(roads, start, end) {
    const memo = new Map();
    function visit(node) {
        if (node === end) return 0;
        if (memo.has(node)) return memo.get(node);
        let best = null;
        for (const [child, reward] of roads[node]) {
            const later = visit(child);
            if (later !== null) {
                const total = reward + later;
                if (best === null || total > best) best = total;
            }
        }
        memo.set(node, best);
        return best;
    }
    return visit(start);
}`,pythonCode:`def solve(roads, start, end):
    memo = {}
    def visit(node):
        if node == end:
            return 0
        if node in memo:
            return memo[node]
        best = None
        for child, reward in roads[node]:
            later = visit(child)
            if later is not None:
                total = reward + later
                if best is None or total > best:
                    best = total
        memo[node] = best
        return best
    return visit(start)`,englishPseudocode:{javascript:`FUNCTION choose the most rewarding road
    FUNCTION find the best remaining reward at a node:
        At the destination, return zero remaining reward
        Reuse any saved answer for this node
        For each outgoing road whose neighbor can finish:
            Combine its reward with the neighbor's best remaining reward
            Keep the largest completed total
        Save the result, or mark this node unreachable if no road leads home
    Return the answer for the starting node`,python:`FUNCTION choose the most rewarding road
    FUNCTION find the best remaining reward at a node:
        At the destination, return zero remaining reward
        Reuse any saved answer for this node
        For each outgoing road whose neighbor can finish:
            Combine its reward with the neighbor's best remaining reward
            Keep the largest completed total
        Save the result, or mark this node unreachable if no road leads home
    Return the answer for the starting node`},walkthrough:`At D (3), the remaining reward is 0.
B→D earns 5 and C→D earns 1.
From A, choosing B earns 2 + 5 = 7; choosing C earns 4 + 1 = 5.
Return 7.`,pythonWalkthrough:`At D (3), the remaining reward is 0.
B→D earns 5 and C→D earns 1.
From A, choosing B earns 2 + 5 = 7; choosing C earns 4 + 1 = 5.
Return 7.`,explanation:"The highest local edge does not necessarily begin the most valuable complete route.",timeComplexity:"O(V + E)",spaceComplexity:"O(V)",variables:{V:"number of nodes",E:"number of directed edges"},example:`roads = [[[1, 2], [2, 4]], [[3, 5]], [[3, 1]], []]
start = 0
end = 3
Output = 7`}],t=[{args:[[[[1,2],[2,4]],[[3,5]],[[3,1]],[]],0,3],want:7},{args:[[[[1,-4]],[],[]],0,2],want:null},{args:[[[[1,-4]],[]],0,1],want:-4}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
