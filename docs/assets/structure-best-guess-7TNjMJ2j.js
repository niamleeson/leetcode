const e="Each pending route is [cost already spent, lower bound still needed]. Return the zero-based index with the smallest combined score. Keep the earliest index on ties. There is at least one route.\n\n**Examples**\n\n```text\nroutes = [[1, 8], [4, 2], [3, 3]]\nOutput = 1\n```\n\n```text\nroutes = [[0, 4]]\nOutput = 0\n```",t=[{title:"Choose the next route by its optimistic total",intuition:"Comparing full optimistic totals accounts for both the trip so far and how far remains.",hints:["Should an equally promising later route replace the first?"],approach:"Score each route, updating the selected index only when a score is strictly smaller.",explanation:"This isolates A*’s priority choice before adding a graph and a priority queue.",code:`function solve(routes) {
    let best = 0;
    let score = routes[0][0] + routes[0][1];
    for (let i = 1; i < routes.length; i++) {
        const next = routes[i][0] + routes[i][1];
        if (next < score) {
            best = i;
            score = next;
        }
    }
    return best;
}`,pythonCode:`def solve(routes):
    best = 0
    score = sum(routes[0])
    for i in range(1, len(routes)):
        next_score = sum(routes[i])
        if next_score < score:
            best = i
            score = next_score
    return best`,englishPseudocode:{javascript:`FUNCTION choose the next route by its optimistic total
    Select the first route and remember its optimistic total.
    For each later route:
        Add its spent and remaining costs.
        If its total improves on the selection:
            Remember this route and score.
    Return the selected position.`,python:`FUNCTION choose the next route by its optimistic total
    Select the first route and remember its optimistic total.
    For each later route:
        Add its spent and remaining costs.
        If its total improves on the selection:
            Remember this route and score.
    Return the selected position.`},walkthrough:`Route 0 scores 1 + 8 = 9.
Route 1 scores 4 + 2 = 6. Select it.
Route 2 also scores 6. Preserve the earlier choice. Return 1.`,pythonWalkthrough:`Route 0 scores 1 + 8 = 9.
Route 1 scores 4 + 2 = 6. Select it.
Route 2 also scores 6. Preserve the earlier choice. Return 1.`,timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of pending routes."},example:`routes = [[1, 8], [4, 2], [3, 3]]
Output = 1`}],o=[{args:[[[1,8],[4,2],[3,3]]],want:1},{args:[[[0,4]]],want:0},{args:[[[1,1],[0,2]]],want:0}],s={descriptionMarkdown:e,solutions:t,cases:o};export{o as cases,s as default,e as descriptionMarkdown,t as solutions};
