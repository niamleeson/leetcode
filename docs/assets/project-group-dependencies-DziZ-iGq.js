const e="Write `solve(groups, edges)`. Every item already has a nonnegative group ID. A directed item edge [a, b] requires item a before item b. Return the distinct [group of a, group of b] edges needed to order whole groups as contiguous blocks. Keep the first occurrence order. Constraints inside one group are handled separately.\n\n**Examples**\n\n```text\ngroups = [0, 0, 1, 1]\nedges = [[0, 1], [0, 2], [1, 3], [2, 3]]\nOutput = [[0, 1]]\n```\n\n```text\ngroups = [2, 5, 2]\nedges = [[0, 1], [1, 2]]\nOutput = [[2, 5], [5, 2]]\n```",r=[{title:"Turn item prerequisites into group prerequisites",intuition:"If any item in group A must precede an item in B, placing B before A would violate that prerequisite. Several such item edges can all impose the same block-order rule.",approach:"Translate each endpoint to its group. Ignore edges within one group. Append each previously unseen directed group pair and remember it.",hints:["Would an edge from one item to another in the same group constrain the order of two whole groups?","Does A before B imply B before A?"],code:`function solve(groups, edges) {
    const result = [];
    const seen = new Set();
    for (const [a, b] of edges) {
        const from = groups[a];
        const to = groups[b];
        const key = from + ',' + to;
        if (from !== to && !seen.has(key)) {
            seen.add(key);
            result.push([from, to]);
        }
    }
    return result;
}`,pythonCode:`def solve(groups, edges):
    result = []
    seen = set()
    for a, b in edges:
        pair = (groups[a], groups[b])
        if pair[0] != pair[1] and pair not in seen:
            seen.add(pair)
            result.append(list(pair))
    return result`,englishPseudocode:{javascript:`FUNCTION turn item prerequisites into group prerequisites
    For each directed edge look up the two group IDs.
    If the groups differ and the ordered pair is new, record it.
    Return the recorded pairs in first-seen order.`,python:`FUNCTION turn item prerequisites into group prerequisites
    For each directed edge look up the two group IDs.
    If the groups differ and the ordered pair is new, record it.
    Return the recorded pairs in first-seen order.`},walkthrough:"Groups [0, 0, 1, 1] put items 0 and 1 together. Edge 0→1 stays inside group 0. Edges 0→2 and 1→3 both require group 0 before group 1. Edge 2→3 stays inside group 1. Return [[0, 1]].",pythonWalkthrough:"Groups [0, 0, 1, 1] put items 0 and 1 together. Edge 0→1 stays inside group 0. Edges 0→2 and 1→3 both require group 0 before group 1. Edge 2→3 stays inside group 1. Return [[0, 1]].",explanation:"Checking the direction of every cross-group edge ensures every required block precedence appears. Distinct IDs make same-group constraints recognizable.",timeComplexity:"O(m) expected",spaceComplexity:"O(g)",variables:{m:"number of item edges",g:"number of distinct cross-group edges"},example:`groups = [0, 0, 1, 1]
edges = [[0, 1], [0, 2], [1, 3], [2, 3]]
Output = [[0, 1]]`}],o=[{args:[[0,0,1,1],[[0,1],[0,2],[1,3],[2,3]]],want:[[0,1]]},{args:[[2,5,2],[[0,1],[1,2]]],want:[[2,5],[5,2]]},{args:[[7],[]],want:[]},{args:[[2,2],[[1,0]]],want:[]}],t={question:"Can three items with groups [2, 5, 2] obey edges 0→1 and 1→2 while group 2 stays together?",answer:"No. The item order would be 0, 1, 2. The group constraints are 2→5 and 5→2, which form a cycle."},n={descriptionMarkdown:e,solutions:r,cases:o,designCheck:t};export{o as cases,n as default,e as descriptionMarkdown,t as designCheck,r as solutions};
