const e=`Write solve(groups, restrictions, u, v). Each person i currently belongs to group groups[i]. The groups already respect every forbidden pair of people in restrictions. Return true if combining the groups of u and v would still respect all restrictions. Everyone uses zero-based person IDs. Leave the groups unchanged.

**Examples**

\`\`\`text
groups = [0, 0, 2, 2, 4]
restrictions = [[0, 3]]
u = 2
v = 1
Output = false
\`\`\`

\`\`\`text
groups = [0, 0, 2, 2, 4]
restrictions = [[0, 3]]
u = 4
v = 1
Output = true
\`\`\``,r={question:"When a pair of people is forbidden, which two group labels would a new request have to connect to violate it?",answer:"Look up both forbidden people in the current group table. Reject a request joining exactly those two groups in either order. Joining two people already in one group is safe."},t=[{title:"Test a proposed merge before changing any groups",intuition:"The effects of a friendship extend to every member of both groups. A single request connects all cross-group pairs at once.",approach:"Read the two proposed group IDs. For each restriction, compare its group IDs with the proposed pair in both orientations. Return false on a match and true if every check passes.",hints:["The people named in a restriction may differ from both people requesting friendship.","Try reversing the order of the request. The result should stay the same."],code:`function solve(groups, restrictions, u, v) {
    const a = groups[u];
    const b = groups[v];
    for (const [x, y] of restrictions) {
        const left = groups[x];
        const right = groups[y];
        if ((a === left && b === right) || (a === right && b === left)) {
            return false;
        }
    }
    return true;
}`,pythonCode:`def solve(groups, restrictions, u, v):
    a, b = groups[u], groups[v]
    for x, y in restrictions:
        left, right = groups[x], groups[y]
        if (a == left and b == right) or (a == right and b == left):
            return False
    return True`,englishPseudocode:{javascript:`FUNCTION test a proposed group merge
    Read the two group labels in the request
    For each forbidden pair of people
        Read the labels of their groups
        If these match the requested labels in either order, return false
    Return true`,python:`FUNCTION test a proposed group merge
    Read the two group labels in the request
    For each forbidden pair of people
        Read the labels of their groups
        If these match the requested labels in either order, return false
    Return true`},walkthrough:`1. People 2 and 1 request a link. Their groups are 2 and 0.
2. People 0 and 3 must stay apart. Their groups are 0 and 2.
3. The order is reversed, but the two labels match. Reject the link.`,pythonWalkthrough:`1. People 2 and 1 request a link. Their groups are 2 and 0.
2. People 0 and 3 must stay apart. Their groups are 0 and 2.
3. The order is reversed, but the two labels match. Reject the link.`,explanation:"Only pairs with one endpoint in each group become connected for the first time. Any forbidden pair of that form blocks the merge. Every later request needs fresh group labels because an earlier accepted request may have changed them.",timeComplexity:"O(r + 1)",spaceComplexity:"O(1)",variables:{r:"number of restrictions"},example:`groups = [0, 0, 2, 2, 4]
restrictions = [[0, 3]]
u = 2
v = 1
Output = false`}],n=[{args:[[0,0,2,2,4],[[0,3]],2,1],want:!1},{args:[[0,0,2,2,4],[[0,3]],4,1],want:!0},{args:[[0,0,2],[[0,2]],1,0],want:!0},{args:[[0,1],[],0,1],want:!0},{args:[[0,1,2,2],[[0,1],[3,1]],1,2],want:!1}],o={descriptionMarkdown:e,designCheck:r,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,r as designCheck,t as solutions};
