const e="Write `solve(outgoing, start)`. Vertices are indices of the adjacency list outgoing. Each stored destination represents a separate directed edge. An itinerary using every edge exactly once from start is guaranteed. When leaving a vertex, take its last unused destination in the supplied order. Return the full vertex itinerary in travel order, including start and the final stop. With no edges return [start].\n\n**Examples**\n\n```text\noutgoing = [[2, 1], [], [0]]\nstart = 0\nOutput = [0, 2, 0, 1]\n```\n\n```text\noutgoing = [[1], [0]]\nstart = 0\nOutput = [0, 1, 0]\n```",t=[{title:"Finish a directed trail on backtracking",intuition:"An unused branch can still join the itinerary before a dead end. A stack keeps the earlier junction open until every departure from it has been consumed.",approach:"Copy the departure lists. Follow the last available edge from the top of a stack. When the top vertex has no departure left, pop it into a finished list. Reverse the finished list once.",hints:["In 0→1, 0→2, 2→0, what happens if you visit the dead end 1 first?","Which stop can already be fixed at the end of the route when it has no remaining departure?"],code:`function solve(outgoing, start) {
    const unused = outgoing.map(destinations => [...destinations]);
    const stack = [start];
    const finished = [];
    while (stack.length > 0) {
        const at = stack[stack.length - 1];
        if (unused[at].length > 0) {
            stack.push(unused[at].pop());
        } else {
            finished.push(stack.pop());
        }
    }
    return finished.reverse();
}`,pythonCode:`def solve(outgoing, start):
    unused = [row.copy() for row in outgoing]
    stack = [start]
    finished = []
    while stack:
        at = stack[-1]
        if unused[at]:
            stack.append(unused[at].pop())
        else:
            finished.append(stack.pop())
    finished.reverse()
    return finished`,englishPseudocode:{javascript:`FUNCTION finish a directed trail on backtracking
    Push the designated start vertex onto the stack.
    While the stack has vertices, inspect its top.
        If the top has an unused outgoing edge, consume it and push its destination.
        Otherwise pop the top into the finished list.
    Reverse the finished list to obtain travel order.`,python:`FUNCTION finish a directed trail on backtracking
    Push the designated start vertex onto the stack.
    While the stack has vertices, inspect its top.
        If the top has an unused outgoing edge, consume it and push its destination.
        Otherwise pop the top into the finished list.
    Reverse the finished list to obtain travel order.`},walkthrough:"Start at 0. Take the last listed edge 0→1. Vertex 1 has no edges left, so finished becomes [1]. From the still-open 0, take 0→2 and 2→0. Pop 0, 2, then the earlier 0. Now finished is [1, 0, 2, 0]. Reverse it to get [0, 2, 0, 1].",pythonWalkthrough:"Start at 0. Take the last listed edge 0→1. Vertex 1 has no edges left, so finished becomes [1]. From the still-open 0, take 0→2 and 2→0. Pop 0, 2, then the earlier 0. Now finished is [1, 0, 2, 0]. Reverse it to get [0, 2, 0, 1].",explanation:"Consuming an edge removes exactly one departure. Backtracking places a finished suffix after any remaining excursion at a vertex still on the stack. Under the guaranteed-trail assumption, reversing the finishing order joins every excursion into one itinerary.",timeComplexity:"O(v + e)",spaceComplexity:"O(v + e)",variables:{v:"number of adjacency lists",e:"number of directed edges"},example:`outgoing = [[2, 1], [], [0]]
start = 0
Output = [0, 2, 0, 1]`}],n=[{args:[[[2,1],[],[0]],0],want:[0,2,0,1]},{args:[[[1],[0]],0],want:[0,1,0]},{args:[[[]],0],want:[0]},{args:[[[1,1],[0]],0],want:[0,1,0,1]},{args:[[[0,0]],0],want:[0,0,0]}],s={question:"Why would marking vertex 0 visited after its first departure break the worked example?",answer:"The route must return to vertex 0 to use its other departure. Track individual edges, allowing repeats of the same vertex."},i={descriptionMarkdown:e,solutions:t,cases:n,designCheck:s};export{n as cases,i as default,e as descriptionMarkdown,s as designCheck,t as solutions};
