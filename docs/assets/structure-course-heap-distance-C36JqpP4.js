const e=`adj[u] lists [v, cost] for nonnegative directed edges. Starting from start, return the cheapest price to reach goal or −1 if unreachable. A vertex may have more than one pending price.

**Examples**

\`\`\`text
adj = [[[1, 5], [2, 1]], [], [[1, 2]]]
start = 0
goal = 1
Output = 3
\`\`\`

\`\`\`text
adj = [[], []]
start = 0
goal = 1
Output = -1
\`\`\``,n=[{title:"Choose the cheapest pending journey",intuition:"A heap can retain a superseded offer. The distance table identifies which entries still represent the best known price.",hints:["Why is it safe to finish when removing the destination, and unsafe to finish on its first discovery?"],approach:"Extend only the cheapest current offer and record improvements separately from pending entries.",explanation:"With nonnegative prices, an unsettled route cannot improve a current entry cheaper than all unfinished routes.",code:`function solve(adj, start, goal) {
    const heap = new MinHeap();
    const best = Array(adj.length).fill(Infinity);
    best[start] = 0;
    heap.push([0, start]);
    while (heap.size) {
        const [price, u] = heap.pop();
        if (price !== best[u]) continue;
        if (u === goal) return price;
        for (const [v, edge] of adj[u]) {
            const offer = price + edge;
            if (offer >= best[v]) continue;
            best[v] = offer;
            heap.push([offer, v]);
        }
    }
    return -1;
}

class MinHeap {
  constructor() {
    this.heap = [];
  }

  get size() {
    return this.heap.length;
  }

  push(value) {
    const heap = this.heap;
    heap.push(value);

    let i = heap.length - 1;

    // Move up until the parent has a smaller or equal distance.
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);

      if (heap[parent][0] <= heap[i][0]) break;

      [heap[parent], heap[i]] = [heap[i], heap[parent]];
      i = parent;
    }
  }

  pop() {
    const heap = this.heap;
    if (heap.length === 0) return undefined;

    const min = heap[0];
    const last = heap.pop();

    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;

      // Move down, swapping with the smaller child.
      while (true) {
        const left = 2 * i + 1;
        const right = 2 * i + 2;
        let smallest = i;

        if (left < heap.length && heap[left][0] < heap[smallest][0]) {
          smallest = left;
        }

        if (right < heap.length && heap[right][0] < heap[smallest][0]) {
          smallest = right;
        }

        if (smallest === i) break;

        [heap[i], heap[smallest]] = [heap[smallest], heap[i]];
        i = smallest;
      }
    }

    return min;
  }
}`,pythonCode:`def solve(adj, start, goal):
    from heapq import heappush, heappop
    pending = [(0, start)]
    best = [float("inf")] * len(adj)
    best[start] = 0
    while pending:
        price, u = heappop(pending)
        if price != best[u]:
            continue
        if u == goal:
            return price
        for v, edge in adj[u]:
            offer = price + edge
            if offer < best[v]:
                best[v] = offer
                heappush(pending, (offer, v))
    return -1`,englishPseudocode:{javascript:`FUNCTION choose the cheapest pending journey
    Begin with price zero at the starting point
    Repeatedly remove the cheapest pending journey
        Ignore the entry if a cheaper offer has replaced it
        At the destination return its current price
        For each outgoing edge, queue the new offer if it improves that neighbor’s price
    If the heap empties, report that the goal is unreachable

FUNCTION add to the minimum heap
    Place the entry at the end
    While its parent has a larger priority, swap them and continue upward

FUNCTION remove the minimum
    Save the current root, then move the last entry into its slot if present
    While a child has a smaller priority, swap with the smaller child and continue downward
    Return the saved root`,python:`FUNCTION choose the cheapest pending journey
    Begin with price zero at the starting point
    Repeatedly remove the cheapest pending journey
        Ignore the entry if a cheaper offer has replaced it
        At the destination return its current price
        For each outgoing edge, queue the new offer if it improves that neighbor’s price
    If the heap empties, report that the goal is unreachable`},walkthrough:"For edges 0→1 costing 5, 0→2 costing 1, and 2→1 costing 2, queue 5 for 1 and 1 for 2. Remove 2 at price 1 and offer 3 to 1. Remove 1 at price 3 and finish. The older price 5 was superseded.",pythonWalkthrough:"For edges 0→1 costing 5, 0→2 costing 1, and 2→1 costing 2, queue 5 for 1 and 1 for 2. Remove 2 at price 1 and offer 3 to 1. Remove 1 at price 3 and finish. The older price 5 was superseded.",timeComplexity:"O(V + (E + 1) log(E + 2))",spaceComplexity:"O(V + E)",variables:{V:"number of vertices",E:"number of adjacency entries"},example:`adj = [[[1, 5], [2, 1]], [], [[1, 2]]]
start = 0
goal = 1
Output = 3`}],t=[{args:[[[[1,5],[2,1]],[],[[1,2]]],0,1],want:3},{args:[[[],[]],0,1],want:-1}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
