const e=`Attach a grandchild worth 1 to the node worth 2. Reuse your leaf rule and addition to return every subtree total.

A nonempty tree has root node 0. values gives each node’s value and children gives its list of child indices. Return totals indexed by node.

**Examples**

\`\`\`text
values = [4, 2, 3, 1]
children = [[1, 2], [3], [], []]
Output = [10, 3, 3, 1]
\`\`\`

\`\`\`text
values = [5]
children = [[]]
Output = [5]
\`\`\`

\`\`\`text
values = []
children = []
Output = []
\`\`\``,n=[{title:"Return all subtree totals",intuition:"Every node belongs to exactly one child subtree below its parent. Adding the completed children before returning gives each node the sum of its own subtree.",approach:"Solve each child completely before adding its total to its parent.",hints:["Finish a child's total before adding it to the parent."],code:`function solve(values, children) {
    const total = [...values];
    function visit(node) {
        for (const child of children[node]) {
            total[node] += visit(child);
        }
        return total[node];
    }
    if (values.length) visit(0);
    return total;
}`,pythonCode:`def solve(values, children):
    total = values.copy()
    def visit(node):
        for child in children[node]:
            total[node] += visit(child)
        return total[node]
    if values:
        visit(0)
    return total`,englishPseudocode:{javascript:`FUNCTION return all subtree totals
    Give each node an initial total equal to its own value
    FUNCTION visit a node:
        For every child, visit its subtree and add its returned sum
        Return the finished total for this node
    Visit the root if the tree contains a node
    Return the totals in node order`,python:`FUNCTION return all subtree totals
    Give each node an initial total equal to its own value
    FUNCTION visit a node:
        For every child, visit its subtree and add its returned sum
        Return the finished total for this node
    Visit the root if the tree contains a node
    Return the totals in node order`},walkthrough:`Values [4,2,3,1].
Node 0 has children 1 and 2; node 1 has child 3.
Node 3 returns 1, so node 1 returns 2 + 1 = 3.
Node 2 returns 3.
Root 0 returns 4 + 3 + 3 = 10.
Return [10,3,3,1].`,pythonWalkthrough:`Values [4,2,3,1].
Node 0 has children 1 and 2; node 1 has child 3.
Node 3 returns 1, so node 1 returns 2 + 1 = 3.
Node 2 returns 3.
Root 0 returns 4 + 3 + 3 = 10.
Return [10,3,3,1].`,explanation:"Attaching a grandchild changes its ancestors’ totals but leaves the other branches independent.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of nodes, including the returned totals and possible call stack"},example:`values = [4, 2, 3, 1]
children = [[1, 2], [3], [], []]
Output = [10, 3, 3, 1]`}],t=[{args:[[4,2,3,1],[[1,2],[3],[],[]]],want:[10,3,3,1]},{args:[[5],[[]]],want:[5]},{args:[[],[]],want:[]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
