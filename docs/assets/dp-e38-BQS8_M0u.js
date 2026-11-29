const e=`Record subtree sizes once, then walk from parent to child carrying the distance sum across each edge.

children lists the children of each node in a unit-edge rooted tree. Node 0 is the initial root. Return one distance sum per possible root.

**Examples**

\`\`\`text
children = [[1, 2], [3], [], []]
Output = [4, 4, 6, 6]
\`\`\`

\`\`\`text
children = [[]]
Output = [0]
\`\`\`

\`\`\`text
children = []
Output = []
\`\`\``,n=[{title:"Find every root's sum",intuition:"One traversal measures every node’s depth and subtree size. A second traversal shifts the known distance total across each edge, adjusting it by the numbers of nodes on its two sides.",approach:"Use a depth-first pass to record subtree sizes and sum the depths from the initial root. On a second pass use the edge adjustment to carry each answer to its children.",hints:["Which two facts let you transfer a parent’s completed answer to one child?"],code:`function solve(children) {
    const n = children.length;
    if (n === 0) return [];
    const size = Array(n).fill(1);
    const sum = Array(n).fill(0);
    function measure(node, depth) {
        sum[0] += depth;
        for (const child of children[node]) {
            measure(child, depth + 1);
            size[node] += size[child];
        }
    }
    function reroot(node) {
        for (const child of children[node]) {
            const below = size[child];
            const outside = n - below;
            sum[child] = sum[node] - below + outside;
            reroot(child);
        }
    }
    measure(0, 0);
    reroot(0);
    return sum;
}`,pythonCode:`def solve(children):
    n = len(children)
    if n == 0:
        return []
    size = [1] * n
    total = [0] * n
    def measure(node, depth):
        total[0] += depth
        for child in children[node]:
            measure(child, depth + 1)
            size[node] += size[child]
    def reroot(node):
        for child in children[node]:
            below = size[child]
            outside = n - below
            total[child] = total[node] - below + outside
            reroot(child)
    measure(0, 0)
    reroot(0)
    return total`,englishPseudocode:{javascript:`FUNCTION find every root's sum
    Return an empty list for an empty tree
    FUNCTION measure a node at its depth:
        Add this depth to the initial root's distance sum
        Visit each child one edge deeper and add its subtree size to this node's size
    FUNCTION move the root from one node toward its children:
        For each child, subtract the child-side size and add the other-side size to the parent's sum
        Carry the resulting sum onward from the child
    Measure from node zero, then move the root across the tree
    Return the distance sums in node order`,python:`FUNCTION find every root's sum
    Return an empty list for an empty tree
    FUNCTION measure a node at its depth:
        Add this depth to the initial root's distance sum
        Visit each child one edge deeper and add its subtree size to this node's size
    FUNCTION move the root from one node toward its children:
        For each child, subtract the child-side size and add the other-side size to the parent's sum
        Carry the resulting sum onward from the child
    Measure from node zero, then move the root across the tree
    Return the distance sums in node order`},walkthrough:`For 0→{1,2}, 1→{3}, depths [0,1,1,2] give root sum 4.
Leaves 2 and 3 each have size 1.
Node 1 has size 2, and root 0 has size 4.
Cross 0→1: 4−2+2=4.
Cross 1→3: 4−1+3=6.
Cross 0→2: 4−1+3=6.
Return [4,4,6,6].`,pythonWalkthrough:`For 0→{1,2}, 1→{3}, depths [0,1,1,2] give root sum 4.
Leaves 2 and 3 each have size 1.
Node 1 has size 2, and root 0 has size 4.
Cross 0→1: 4−2+2=4.
Cross 1→3: 4−1+3=6.
Cross 0→2: 4−1+3=6.
Return [4,4,6,6].`,explanation:"At the second visit to a node its distance sum is already known. All of its children can therefore derive their totals immediately, including grandchildren reached further down the recursion.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of nodes in the tree"},example:`children = [[1, 2], [3], [], []]
Output = [4, 4, 6, 6]`}],t=[{args:[[[1,2],[3],[],[]]],want:[4,4,6,6]},{args:[[[]]],want:[0]},{args:[[]],want:[]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
