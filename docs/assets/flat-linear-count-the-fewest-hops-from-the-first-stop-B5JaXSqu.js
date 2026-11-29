const e="A nonempty directed graph lists outgoing neighbors for each numbered stop. Starting at stop zero, return the minimum number of edges to every stop, using -1 for an unreachable stop. Each edge costs one hop.\n\n**Examples**\n\n```text\nneighbors = [[1, 2], [3], [3], [], []]\nOutput = [0, 1, 1, 2, -1]\n```\n\n```text\nneighbors = [[]]\nOutput = [0]\n```",n=[{args:[[[1,2],[3],[3],[],[]]],want:[0,1,1,2,-1]},{args:[[[]]],want:[0]}],t=[{title:"Count the fewest hops from the first stop",intuition:"A queue finishes all stops at a given distance before exploring the next distance. The first discovery therefore gives a shortest route.",approach:"Assign distance zero to the start and put it in a queue. While a queued stop remains. Return all distances, retaining the missing marker for unreachable stops.",hints:["When should you mark a stop as discovered if two parents both point to it?"],code:`function solve(neighbors) {
    const hops = Array(neighbors.length).fill(-1);
    hops[0] = 0;
    const queue = [0];
    let front = 0;
    while (front < queue.length) {
        const node = queue[front++];
        for (const next of neighbors[node]) {
            if (hops[next] === -1) {
                hops[next] = hops[node] + 1;
                queue.push(next);
            }
        }
    }
    return hops;
}`,pythonCode:`def solve(neighbors):
    hops = [-1] * len(neighbors)
    hops[0] = 0
    queue = [0]
    front = 0
    while front < len(queue):
        node = queue[front]
        front += 1
        for nxt in neighbors[node]:
            if hops[nxt] == -1:
                hops[nxt] = hops[node] + 1
                queue.append(nxt)
    return hops`,englishPseudocode:{javascript:`FUNCTION count the fewest hops from the first stop
    Assign distance zero to the start and put it in a queue
    While a queued stop remains:
        Take the oldest stop and inspect each outgoing neighbor
        For any unseen neighbor, record one more hop and enqueue it immediately
    Return all distances, retaining the missing marker for unreachable stops`,python:`FUNCTION count the fewest hops from the first stop
    Assign distance zero to the start and put it in a queue
    While a queued stop remains:
        Take the oldest stop and inspect each outgoing neighbor
        For any unseen neighbor, record one more hop and enqueue it immediately
    Return all distances, retaining the missing marker for unreachable stops`},walkthrough:`1. For [[1,2],[3],[3],[],[]], enqueue 0 at distance 0.
2. Pop 0 and enqueue 1 and 2 at distance 1. Pop 1 and enqueue 3 at distance 2.
3. Pop 2; 3 already has its shortest distance. Pop 3 with no outgoing edges. Stop 4 stays unreachable.
4. Return [0,1,1,2,-1].`,pythonWalkthrough:`1. For [[1,2],[3],[3],[],[]], enqueue 0 at distance 0.
2. Pop 0 and enqueue 1 and 2 at distance 1. Pop 1 and enqueue 3 at distance 2.
3. Pop 2; 3 already has its shortest distance. Pop 3 with no outgoing edges. Stop 4 stays unreachable.
4. Return [0,1,1,2,-1].`,explanation:"Marking at enqueue time prevents duplicate work on repeated links or cycles.",timeComplexity:"O(V + E)",spaceComplexity:"O(V)",variables:{V:"number of stops",E:"number of directed links"},example:`neighbors = [[1, 2], [3], [3], [], []]
Output = [0, 1, 1, 2, -1]`}],o={descriptionMarkdown:e,cases:n,solutions:t};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
