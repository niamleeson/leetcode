const e=`For each node, use the longest branches from different children to test a path through it. Track the longest such path anywhere and return its length in edges.

children lists the child indices of each tree node. Root index is zero in a nonempty tree. Length is measured in edges.

**Examples**

\`\`\`text
children = [[1], [2, 3], [], []]
Output = 2
\`\`\`

\`\`\`text
children = [[1, 2], [3], [4], [], []]
Output = 4
\`\`\`

\`\`\`text
children = []
Output = 0
\`\`\``,n=[{title:"Find a tree's diameter",intuition:"Every simple tree path has a highest node. At that node it joins its two longest downward arms, allowing a missing arm to have length zero.",approach:"Test the two longest child branches at each node and keep the greatest finished length anywhere.",hints:["The two longest arms must come from distinct children."],code:`function solve(children) {
    let diameter = 0;
    function depth(node) {
        let first = 0;
        let second = 0;
        for (const child of children[node]) {
            const branch = 1 + depth(child);
            if (branch >= first) {
                second = first;
                first = branch;
            } else if (branch > second) {
                second = branch;
            }
        }
        diameter = Math.max(diameter, first + second);
        return first;
    }
    if (children.length) depth(0);
    return diameter;
}`,pythonCode:`def solve(children):
    diameter = 0
    def depth(node):
        nonlocal diameter
        first = second = 0
        for child in children[node]:
            branch = 1 + depth(child)
            if branch >= first:
                second, first = first, branch
            elif branch > second:
                second = branch
        diameter = max(diameter, first + second)
        return first
    if children:
        depth(0)
    return diameter`,englishPseudocode:{javascript:`FUNCTION find a tree's diameter
    Start the longest complete path at zero
    FUNCTION find a node's downward depth:
        Start two empty branches
        For each child, include the connecting edge in its returned depth
            Insert this branch among the two longest when it qualifies
        Test whether the two longest joined branches improve the longest complete path
        Return only the longest single branch for use by the parent
    Visit the root of a nonempty tree and return the best complete path`,python:`FUNCTION find a tree's diameter
    Start the longest complete path at zero
    FUNCTION find a node's downward depth:
        Start two empty branches
        For each child, include the connecting edge in its returned depth
            Insert this branch among the two longest when it qualifies
        Test whether the two longest joined branches improve the longest complete path
        Return only the longest single branch for use by the parent
    Visit the root of a nonempty tree and return the best complete path`},walkthrough:`The root has child 1; child 1 points to leaves 2 and 3.
Both leaves return depth 0.
Their parent has two branches of length 1, so it records diameter 2 and returns depth 1.
The root has a branch of length 2 and a missing second branch of length 0.
Its path also measures 2.
Return 2.`,pythonWalkthrough:`The root has child 1; child 1 points to leaves 2 and 3.
Both leaves return depth 0.
Their parent has two branches of length 1, so it records diameter 2 and returns depth 1.
The root has a branch of length 2 and a missing second branch of length 0.
Its path also measures 2.
Return 2.`,explanation:"Every tree path has a highest node where its downward branches meet.",timeComplexity:"O(N)",spaceComplexity:"O(H)",variables:{N:"number of nodes in the tree",H:"height of the rooted tree"},example:`children = [[1], [2, 3], [], []]
Output = 2`}],t=[{args:[[[1],[2,3],[],[]]],want:2},{args:[[[1,2],[3],[4],[],[]]],want:4},{args:[[]],want:0}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
