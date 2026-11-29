const e="A team chart is a binary tree of [score,left,right] nodes, with null for missing reports. For each depth, return the count of people whose score is at least every manager’s score on their own path to the root. Include the root. An empty chart returns an empty list.\n\n**Examples**\n\n```text\nroot = [5, [4, [5, null, null], null], [9, null, null]]\nOutput = [1, 1, 1]\n```\n\n```text\nroot = null\nOutput = []\n```",t=[{title:"Find record holders on the team chart",intuition:"The depth groups come from the level order, while each child inherits only the best score from its own reporting line.",approach:"Carry one path record with every pending node. Count matches before advancing the whole row.",hints:["Can a manager in a different branch set the record for this report?"],code:`function solve(root) {
    if (root === null) return [];
    let row = [[root, root[0]]];
    const result = [];
    while (row.length) {
        const next = [];
        let count = 0;
        for (const [node, previous] of row) {
            const [score, left, right] = node;
            if (score >= previous) count++;
            const record = Math.max(score, previous);
            if (left !== null) next.push([left, record]);
            if (right !== null) next.push([right, record]);
        }
        result.push(count);
        row = next;
    }
    return result;
}`,pythonCode:`def solve(root):
    if root is None:
        return []
    row = [(root, root[0])]
    result = []
    while row:
        following = []
        count = 0
        for node, previous in row:
            score, left, right = node
            if score >= previous:
                count += 1
            record = max(score, previous)
            for child in (left, right):
                if child is not None:
                    following.append((child, record))
        result.append(count)
        row = following
    return result`,englishPseudocode:{javascript:`FUNCTION find record holders on the team chart
    If the chart is empty, return no rows
    Begin with the root and its score
    For every level:
        For each person, count a score that meets the path record
        Carry the larger of the record and current score to each direct report
        Save this level’s count and move to its reports
    Return all counts`,python:`FUNCTION find record holders on the team chart
    If the chart is empty, return no rows
    Begin with the root and its score
    For every level:
        For each person, count a score that meets the path record
        Carry the larger of the record and current score to each direct report
        Save this level’s count and move to its reports
    Return all counts`},walkthrough:`1. Root 5 has left report 4 with child 5 and right report 9. The root qualifies, giving [1].
2. At depth one, 4 falls short of 5 and 9 qualifies, giving count 1.
3. The grandchild 5 inherits record 5 through its own branch, so it qualifies. Return [1,1,1].`,pythonWalkthrough:`1. Root 5 has left report 4 with child 5 and right report 9. The root qualifies, giving [1].
2. At depth one, 4 falls short of 5 and 9 qualifies, giving count 1.
3. The grandchild 5 inherits record 5 through its own branch, so it qualifies. Return [1,1,1].`,explanation:"A single shared maximum for the entire row would incorrectly let the score 9 disqualify the unrelated grandchild.",timeComplexity:"O(N)",spaceComplexity:"O(W + H)",variables:{N:"number of people",W:"maximum width of the chart",H:"number of returned depth counts"},example:`root = [5, [4, [5, null, null], null], [9, null, null]]
Output = [1, 1, 1]`}],n=[{args:[[5,[4,[5,null,null],null],[9,null,null]]],want:[1,1,1]},{args:[null],want:[]},{args:[[2,[2,null,null],[3,null,null]]],want:[1,2]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
