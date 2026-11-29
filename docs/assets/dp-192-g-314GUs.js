const e=`Have each subtree return its take and skip totals for a whole tree. Combine independent choices from the children and return the better total at the root.

The root of a nonempty tree is node 0. values gives node values and children lists their children by index. Taking no nodes earns zero.

**Examples**

\`\`\`text
values = [4, 2, 3, 5]
children = [[1, 2], [3], [], []]
Output = 9
\`\`\`

\`\`\`text
values = [1, 7, 8]
children = [[1, 2], [], []]
Output = 15
\`\`\`

\`\`\`text
values = []
children = []
Output = 0
\`\`\``,t=[{title:"House Robber on a tree",intuition:"A child subtree only needs to tell its parent the total when its root is taken and the total when it is skipped. Different children can then be combined independently.",approach:"Have each subtree report the totals for taking or skipping its root, then combine child reports.",hints:["Can the parent make its decision from just two numbers per child?"],code:`function solve(values, children) {
    function visit(node) {
        let take = values[node];
        let skip = 0;
        for (const child of children[node]) {
            const [childTake, childSkip] = visit(child);
            take += childSkip;
            skip += Math.max(childTake, childSkip);
        }
        return [take, skip];
    }
    if (!values.length) return 0;
    const [take, skip] = visit(0);
    return Math.max(take, skip);
}`,pythonCode:`def solve(values, children):
    def visit(node):
        take = values[node]
        skip = 0
        for child in children[node]:
            childTake, childSkip = visit(child)
            take += childSkip
            skip += max(childTake, childSkip)
        return [take, skip]
    if not values:
        return 0
    return max(visit(0))`,englishPseudocode:{javascript:`FUNCTION house Robber on a tree
    FUNCTION score one subtree:
        Start its take total with the node's value and its skip total at zero
        For each child:
            Ask for the child’s take and skip totals
            When taking this node, add the child’s skip total
            When skipping this node, add the child’s better total
        Return the two totals
    Return zero for an empty tree; otherwise return the higher root total`,python:`FUNCTION house Robber on a tree
    FUNCTION score one subtree:
        Start its take total with the node's value and its skip total at zero
        For each child:
            Ask for the child’s take and skip totals
            When taking this node, add the child’s skip total
            When skipping this node, add the child’s better total
        Return the two totals
    Return zero for an empty tree; otherwise return the higher root total`},walkthrough:`Values [4,2,3,5].
Node 0 has children 1 and 2; node 1 has child 3.
Node 3 returns [5,0].
Node 1 returns [2,5].
Node 2 returns [3,0].
Root take = 4 + 5 + 0 = 9.
Root skip = 5 + 3 = 8.
Return 9.`,pythonWalkthrough:`Values [4,2,3,5].
Node 0 has children 1 and 2; node 1 has child 3.
Node 3 returns [5,0].
Node 1 returns [2,5].
Node 2 returns [3,0].
Root take = 4 + 5 + 0 = 9.
Root skip = 5 + 3 = 8.
Return 9.`,explanation:"Separate child subtrees have no edge between them, so their legal gains can be added.",timeComplexity:"O(N)",spaceComplexity:"O(H)",variables:{N:"number of nodes in the tree",H:"height of the rooted tree"},example:`values = [4, 2, 3, 5]
children = [[1, 2], [3], [], []]
Output = 9`}],n=[{args:[[4,2,3,5],[[1,2],[3],[],[]]],want:9},{args:[[1,7,8],[[1,2],[],[]]],want:15},{args:[[],[]],want:0}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
