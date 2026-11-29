const e="A binary tree is either null or [value, left subtree, right subtree]. Return one list of labels per depth, from the root downward and from left to right within a depth.\n\n**Examples**\n\n```text\ntree = [4, [2, null, [3, null, null]], [7, null, null]]\nOutput = [[4], [2, 7], [3]]\n```\n\n```text\ntree = null\nOutput = []\n```",n=[{title:"List the labels on every level",intuition:"All nodes in one frontier share the same depth. Their children belong exclusively to the following depth.",approach:"Collect every label from this row. Keep the next row separate while you inspect the current one.",hints:["When should you switch to the next row?"],code:`function solve(tree) {
    const answer = [];
    let row = tree === null ? [] : [tree];
    while (row.length) {
        const next = [];
        const labels = [];
        for (const node of row) {
            labels.push(node[0]);
            if (node[1] !== null) next.push(node[1]);
            if (node[2] !== null) next.push(node[2]);
        }
        answer.push(labels);
        row = next;
    }
    return answer;
}`,pythonCode:`def solve(tree):
    answer = []
    row = [] if tree is None else [tree]
    while row:
        following = []
        labels = []
        for node in row:
            labels.append(node[0])
            if node[1] is not None:
                following.append(node[1])
            if node[2] is not None:
                following.append(node[2])
        answer.append(labels)
        row = following
    return answer`,englishPseudocode:{javascript:`FUNCTION list the labels on every level
    Put the root in the first row if present
    While the current row has nodes:
        Collect every label from this row
        Collect their children in left-to-right order for the following row
        Save this row’s result, then advance
    Return the results in order`,python:`FUNCTION list the labels on every level
    Put the root in the first row if present
    While the current row has nodes:
        Collect every label from this row
        Collect their children in left-to-right order for the following row
        Save this row’s result, then advance
    Return the results in order`},walkthrough:"Begin with [4]; save [4], then schedule [2, 7]. Save [2, 7]; their only child is 3. Save [3]. Return [[4], [2, 7], [3]].",pythonWalkthrough:"Begin with [4]; save [4], then schedule [2, 7]. Save [2, 7]; their only child is 3. Save [3]. Return [[4], [2, 7], [3]].",explanation:"Left children are queued before right children, preserving left-to-right order at each depth.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of tree nodes, including space for the result and the frontiers"},example:`tree = [4, [2, null, [3, null, null]], [7, null, null]]
Output = [[4], [2, 7], [3]]`}],t=[{args:[[4,[2,null,[3,null,null]],[7,null,null]]],want:[[4],[2,7],[3]]},{args:[null],want:[]}],l={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,l as default,e as descriptionMarkdown,n as solutions};
