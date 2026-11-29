const e=`Two lists show the paths from two tree nodes to their common root, including their starting nodes. Each path runs upward and includes each ancestor once. Return the first member of the first path that also lies on the second path.

**Examples**

\`\`\`text
first = [4, 2, 0]
second = [5, 2, 0]
Output = 2
\`\`\`

\`\`\`text
first = [3, 1, 0]
second = [0]
Output = 0
\`\`\``,t=[{title:"Find the first shared node on two upward paths",intuition:"Along an upward path the first common node is the deepest common ancestor.",hints:["How could you check whether an entry belongs to the second path without searching it each time?"],approach:"Remember the second path in a set, then visit the first path from the bottom up until it meets the set.",explanation:"Both paths reach the same root, so a first shared node exists.",code:`function solve(first, second) {
    const seen = new Set(second);
    for (const node of first) {
        if (seen.has(node)) return node;
    }
}`,pythonCode:`def solve(first, second):
    seen = set(second)
    for node in first:
        if node in seen:
            return node`,englishPseudocode:{javascript:`FUNCTION find the first shared node on two upward paths
    Remember every node on the second upward path.
    Walk upward along the first path:
        Return the first node also on the second path.`,python:`FUNCTION find the first shared node on two upward paths
    Remember every node on the second upward path.
    Walk upward along the first path:
        Return the first node also on the second path.`},walkthrough:`Remember 5, 2 and 0 from the second path.
The first path begins at 4, which is absent.
Next is 2, which is present. Return 2.`,pythonWalkthrough:`Remember 5, 2 and 0 from the second path.
The first path begins at 4, which is absent.
Next is 2, which is present. Return 2.`,timeComplexity:"O(A + B)",spaceComplexity:"O(B)",variables:{A:"Number of nodes on the first path.",B:"Number of nodes on the second path."},example:`first = [4, 2, 0]
second = [5, 2, 0]
Output = 2`}],n=[{args:[[4,2,0],[5,2,0]],want:2},{args:[[3,1,0],[0]],want:0},{args:[[1],[1]],want:1}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
