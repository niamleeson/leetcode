const e=`In a simple undirected graph, DFS reached a child from its parent. ParentTime is the time the parent was discovered. ChildLow is the earliest discovery time reachable from the child’s subtree using tree edges and at most one back edge, ignoring the edge to the parent. Return whether removing this parent–child edge separates the subtree.

**Examples**

\`\`\`text
parentTime = 4
childLow = 7
Output = true
\`\`\`

\`\`\`text
parentTime = 4
childLow = 4
Output = false
\`\`\``,t=[{title:"Decide if a DFS tree edge is a bridge",intuition:"An alternate edge to the parent or an earlier ancestor lets the subtree reconnect without the tree edge.",hints:["When the two times are equal, is there an alternate route back to the parent?"],approach:"Test whether the child’s earliest escape time is strictly later than the parent’s discovery.",explanation:"Equality means there is a different route to the parent itself. That suffices to avoid a bridge.",code:`function solve(parentTime, childLow) {
    return childLow > parentTime;
}`,pythonCode:`def solve(parent_time, child_low):
    return child_low > parent_time`,englishPseudocode:{javascript:`FUNCTION decide if a dfs tree edge is a bridge
    If the child subtree can only reach vertices discovered after the parent:
        Report that the tree edge is a bridge.
    Otherwise report that an alternate connection exists.`,python:`FUNCTION decide if a dfs tree edge is a bridge
    If the child subtree can only reach vertices discovered after the parent:
        Report that the tree edge is a bridge.
    Otherwise report that an alternate connection exists.`},walkthrough:`The parent was discovered at 4.
The child subtree can reach no discovery earlier than 7 without using the tree edge.
It cannot reconnect to the parent or above, so return true.`,pythonWalkthrough:`The parent was discovered at 4.
The child subtree can reach no discovery earlier than 7 without using the tree edge.
It cannot reconnect to the parent or above, so return true.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`parentTime = 4
childLow = 7
Output = true`}],r=[{args:[4,7],want:!0},{args:[4,4],want:!1},{args:[4,2],want:!1}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
