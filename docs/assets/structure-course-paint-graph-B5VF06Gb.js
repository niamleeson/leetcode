const e="An undirected graph is given by adjacency lists. Can its vertices be colored with two colors so that the endpoints of every edge differ? Return true or false. The graph can have disconnected components or a self-loop.\n\n**Examples**\n\n```text\nadj = [[1, 2], [0, 2], [0, 1]]\nOutput = false\n```\n\n```text\nadj = [[]]\nOutput = true\n```",o=[{title:"Color every connected neighborhood",intuition:"Within each connected component, choosing a start color forces every reachable neighbor’s color.",hints:["How should an edge to a previously colored neighbor be handled?"],approach:"Propagate opposite colors from a seed in every component.",explanation:"Changing the first color only swaps all colors within its component, so a forced contradiction cannot be repaired by a different seed color.",code:`function solve(adj) {
    const color = Array(adj.length).fill(-1);
    for (let start = 0; start < adj.length; start++) {
        if (color[start] !== -1) continue;
        color[start] = 0;
        const todo = [start];
        while (todo.length) {
            const u = todo.pop();
            for (const v of adj[u]) {
                if (color[v] === color[u]) return false;
                if (color[v] === -1) {
                    color[v] = 1 - color[u];
                    todo.push(v);
                }
            }
        }
    }
    return true;
}`,pythonCode:`def solve(adj):
    color = [-1] * len(adj)
    for start in range(len(adj)):
        if color[start] != -1:
            continue
        color[start] = 0
        todo = [start]
        while todo:
            u = todo.pop()
            for v in adj[u]:
                if color[v] == color[u]:
                    return False
                if color[v] == -1:
                    color[v] = 1 - color[u]
                    todo.append(v)
    return True`,englishPseudocode:{javascript:`FUNCTION color every connected neighborhood
    Give one uncolored vertex a starting color for each new group
    While a vertex waits to be checked:
        Require each neighbor to have the opposite color
        An equal-colored neighbor makes the task impossible
        Give unseen neighbors their required color and schedule them
    Return true when every group passes`,python:`FUNCTION color every connected neighborhood
    Give one uncolored vertex a starting color for each new group
    While a vertex waits to be checked:
        Require each neighbor to have the opposite color
        An equal-colored neighbor makes the task impossible
        Give unseen neighbors their required color and schedule them
    Return true when every group passes`},walkthrough:"In triangle 0–1–2–0, color 0 with zero. Both its neighbors must be one. The edge from 2 to 1 now has equal colors. Return false.",pythonWalkthrough:"In triangle 0–1–2–0, color 0 with zero. Both its neighbors must be one. The edge from 2 to 1 now has equal colors. Return false.",timeComplexity:"O(V + E)",spaceComplexity:"O(V)",variables:{V:"number of vertices",E:"number of adjacency entries"},example:`adj = [[1, 2], [0, 2], [0, 1]]
Output = false`}],n=[{args:[[[1,2],[0,2],[0,1]]],want:!1},{args:[[[]]],want:!0}],t={descriptionMarkdown:e,solutions:o,cases:n};export{n as cases,t as default,e as descriptionMarkdown,o as solutions};
