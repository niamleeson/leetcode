const e="cap[u][v] gives the nonnegative integer capacity from u to v. Zero means no pipe. In a small network of at least two vertices, send as much flow as possible from vertex zero to the last vertex. Return the maximum amount.\n\n**Examples**\n\n```text\ncap = [[0, 2, 1], [0, 0, 1], [0, 0, 0]]\nOutput = 2\n```\n\n```text\ncap = [[0, 0], [0, 0]]\nOutput = 0\n```",n=[{title:"Route as much water as the pipes allow",intuition:"Each successful search adds water along one route. Reverse room allows later routes to change earlier choices.",hints:["What does an unreachable sink mean after all possible reverse moves are included?"],approach:"Find a residual route with BFS, push its bottleneck, and retry from the updated network.",explanation:"When no route remains, all capacity crossing from the reachable side to the unreachable side is exhausted. No flow can exceed that cut, so the current flow is maximal.",code:`function solve(cap) {
    const n = cap.length, sink = n - 1;
    const room = cap.map(row => row.slice());
    let total = 0;
    while (true) {
        const parent = Array(n).fill(-1), queue = [0];
        parent[0] = 0;
        for (let head = 0; head < queue.length && parent[sink] === -1; head++) {
            const u = queue[head];
            for (let v = 0; v < n; v++) {
                if (parent[v] === -1 && room[u][v] > 0) {
                    parent[v] = u;
                    queue.push(v);
                }
            }
        }
        if (parent[sink] === -1) return total;
        let extra = Infinity;
        for (let v = sink; v !== 0; v = parent[v]) {
            extra = Math.min(extra, room[parent[v]][v]);
        }
        for (let v = sink; v !== 0; v = parent[v]) {
            const u = parent[v];
            room[u][v] -= extra;
            room[v][u] += extra;
        }
        total += extra;
    }
}`,pythonCode:`def solve(cap):
    n = len(cap)
    sink = n - 1
    room = [row[:] for row in cap]
    total = 0
    while True:
        parent = [-1] * n
        parent[0] = 0
        queue = [0]
        for u in queue:
            if parent[sink] != -1:
                break
            for v in range(n):
                if parent[v] == -1 and room[u][v] > 0:
                    parent[v] = u
                    queue.append(v)
        if parent[sink] == -1:
            return total
        extra = float("inf")
        v = sink
        while v != 0:
            extra = min(extra, room[parent[v]][v])
            v = parent[v]
        v = sink
        while v != 0:
            u = parent[v]
            room[u][v] -= extra
            room[v][u] += extra
            v = u
        total += extra`,englishPseudocode:{javascript:`FUNCTION route as much water as the pipes allow
    Copy all capacities as the initial remaining room
    Repeatedly search from the source along edges with positive room
        Save a discovery parent for each reachable vertex
        If no route reaches the sink, return the total
        Follow the parents to find the least room on the route
        Send that amount, reducing forward room and adding reverse room
        Increase the total by the amount sent`,python:`FUNCTION route as much water as the pipes allow
    Copy all capacities as the initial remaining room
    Repeatedly search from the source along edges with positive room
        Save a discovery parent for each reachable vertex
        If no route reaches the sink, return the total
        Follow the parents to find the least room on the route
        Send that amount, reducing forward room and adding reverse room
        Increase the total by the amount sent`},walkthrough:"For pipes 0→1 of capacity 2, 1→2 of capacity 1 and 0→2 of capacity 1, BFS first uses 0→2. Send 1. Next it finds 0→1→2 and sends 1, exhausting 1→2. A final search reaches 1 but cannot reach 2. Return 2.",pythonWalkthrough:"For pipes 0→1 of capacity 2, 1→2 of capacity 1 and 0→2 of capacity 1, BFS first uses 0→2. Send 1. Next it finds 0→1→2 and sends 1, exhausting 1→2. A final search reaches 1 but cannot reach 2. Return 2.",timeComplexity:"O((F + 1) * V²)",spaceComplexity:"O(V²)",variables:{F:"maximum integral flow; each successful search sends at least one unit",V:"number of vertices in the capacity matrix"},example:`cap = [[0, 2, 1], [0, 0, 1], [0, 0, 0]]
Output = 2`}],t=[{args:[[[0,2,1],[0,0,1],[0,0,0]]],want:2},{args:[[[0,0],[0,0]]],want:0}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
