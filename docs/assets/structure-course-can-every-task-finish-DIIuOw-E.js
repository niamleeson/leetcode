const e="Vertices are numbered from zero. adj[u] lists the neighbors reachable in one move from u. An edge from u to v means u must finish before v. Return whether all tasks can finish.\n\n**Examples**\n\n```text\nadj = [[1], [2], [1]]\nOutput = false\n```\n\n```text\nadj = []\nOutput = true\n```",n=[{title:"Can every task finish?",intuition:"In a dependency cycle each member waits for another member indefinitely.",approach:"Simulate completing ready tasks and compare the schedule size with the number of tasks.",hints:["If tasks remain but none is ready, what prevents them from finishing?"],code:`function solve(adj) {
    const need = Array(adj.length).fill(0);
    for (const row of adj) for (const v of row) need[v]++;
    const ready = need.flatMap((n, v) => n === 0 ? [v] : []);
    for (let head = 0; head < ready.length; head++) {
        for (const v of adj[ready[head]]) {
            need[v]--;
            if (need[v] === 0) ready.push(v);
        }
    }
    return ready.length === adj.length;
}`,pythonCode:`def solve(adj):
    need = [0] * len(adj)
    for row in adj:
        for v in row:
            need[v] += 1
    ready = [v for v, count in enumerate(need) if count == 0]
    head = 0
    while head < len(ready):
        for v in adj[ready[head]]:
            need[v] -= 1
            if need[v] == 0:
                ready.append(v)
        head += 1
    return len(ready) == len(adj)`,englishPseudocode:{javascript:`FUNCTION can every task finish?
    Count unmet prerequisites for each task
    Schedule all tasks with no prerequisites
    For each scheduled task:
        Remove its requirement from each dependent task
        Schedule a dependent when its last requirement disappears
    Return whether every task reached the schedule`,python:`FUNCTION can every task finish?
    Count unmet prerequisites for each task
    Schedule all tasks with no prerequisites
    For each scheduled task:
        Remove its requirement from each dependent task
        Schedule a dependent when its last requirement disappears
    Return whether every task reached the schedule`},walkthrough:"For [[1], [2], [1]], only 0 is ready. Finishing 0 leaves task 1 waiting for 2, and 2 still waits for 1. The schedule has one of three tasks. Return false.",pythonWalkthrough:"For [[1], [2], [1]], only 0 is ready. Finishing 0 leaves task 1 waiting for 2, and 2 still waits for 1. The schedule has one of three tasks. Return false.",explanation:"A finite acyclic graph always has a ready task until every task is removed.",timeComplexity:"O(V + E)",spaceComplexity:"O(V)",variables:{V:"number of vertices",E:"number of adjacency entries"},example:`adj = [[1], [2], [1]]
Output = false`}],a=[{args:[[[1],[2],[1]]],want:!1},{args:[[]],want:!0}],t={descriptionMarkdown:e,solutions:n,cases:a};export{a as cases,t as default,e as descriptionMarkdown,n as solutions};
