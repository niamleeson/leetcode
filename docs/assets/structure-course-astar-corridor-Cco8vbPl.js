const e="A small nonempty rectangular grid uses 0 for open cells and 1 for walls. Travel from the top-left to the bottom-right using orthogonal unit moves. Return the shortest distance, or −1 if impossible. Prioritize a route by steps already taken plus horizontal and vertical steps still needed without walls.\n\n**Examples**\n\n```text\ngrid = [[0, 1], [0, 0]]\nOutput = 2\n```\n\n```text\ngrid = [[1]]\nOutput = -1\n```",t=[{title:"Find a short grid route using a lower bound",intuition:"Every actual route must cover at least the remaining horizontal and vertical gaps. Walls can only increase that distance.",hints:["Which number goes into the best-known-distance table: steps spent, or steps spent plus the estimate?"],approach:"Use the estimate for queue priority and the actual cost for deciding whether an arrival improves a cell.",explanation:"A unit step changes the remaining Manhattan distance by at most one. This consistent lower bound makes the first current goal removed optimal.",code:`function solve(grid) {
    const rows = grid.length, cols = grid[0].length;
    if (grid[0][0] || grid[rows - 1][cols - 1]) return -1;
    const best = grid.map(row => row.map(() => Infinity));
    best[0][0] = 0;
    const heap = new MinHeap();
    heap.push([rows + cols - 2, 0, 0, 0]);
    while (heap.size) {
        const [, cost, r, c] = heap.pop();
        if (cost !== best[r][c]) continue;
        if (r === rows - 1 && c === cols - 1) return cost;
        for (const [y, x] of [[r-1,c], [r+1,c], [r,c-1], [r,c+1]]) {
            if (y < 0 || y >= rows || x < 0 || x >= cols || grid[y][x]) continue;
            const next = cost + 1;
            if (next >= best[y][x]) continue;
            best[y][x] = next;
            const estimate = rows - 1 - y + cols - 1 - x;
            heap.push([next + estimate, next, y, x]);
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
}`,pythonCode:`def solve(grid):
    from heapq import heappop, heappush
    rows, cols = len(grid), len(grid[0])
    if grid[0][0] or grid[-1][-1]:
        return -1
    best = [[float("inf")] * cols for _ in grid]
    best[0][0] = 0
    heap = [(rows + cols - 2, 0, 0, 0)]
    while heap:
        _, cost, r, c = heappop(heap)
        if cost != best[r][c]:
            continue
        if (r, c) == (rows - 1, cols - 1):
            return cost
        for y, x in [(r-1,c), (r+1,c), (r,c-1), (r,c+1)]:
            if not (0 <= y < rows and 0 <= x < cols) or grid[y][x]:
                continue
            following = cost + 1
            if following < best[y][x]:
                best[y][x] = following
                estimate = rows - 1 - y + cols - 1 - x
                heappush(heap, (following + estimate, following, y, x))
    return -1`,englishPseudocode:{javascript:`FUNCTION find a short grid route using a lower bound
    Reject a blocked endpoint
    Queue the start with its distance estimate and actual cost zero
    Repeatedly remove the smallest estimated total
        Ignore an entry superseded by a cheaper arrival
        Return the actual cost on reaching the goal
        For each open neighbor reached more cheaply, queue its actual cost plus its lower bound
    If work runs out, report no route

FUNCTION add to the minimum heap
    Place the entry at the end
    While its parent has a larger priority, swap them and continue upward

FUNCTION remove the minimum
    Save the current root, then move the last entry into its slot if present
    While a child has a smaller priority, swap with the smaller child and continue downward
    Return the saved root`,python:`FUNCTION find a short grid route using a lower bound
    Reject a blocked endpoint
    Queue the start with its distance estimate and actual cost zero
    Repeatedly remove the smallest estimated total
        Ignore an entry superseded by a cheaper arrival
        Return the actual cost on reaching the goal
        For each open neighbor reached more cheaply, queue its actual cost plus its lower bound
    If work runs out, report no route`},walkthrough:"For [[0,1],[0,0]], queue the start with estimate 2. Only the lower cell is open: its cost is 1 and its estimate of remaining steps is 1. From it reach the goal at cost 2 with zero remaining estimate. Remove the goal and return 2.",pythonWalkthrough:"For [[0,1],[0,0]], queue the start with estimate 2. Only the lower cell is open: its cost is 1 and its estimate of remaining steps is 1. From it reach the goal at cost 2 with zero remaining estimate. Remove the goal and return 2.",timeComplexity:"O(N log(N + 2))",spaceComplexity:"O(N)",variables:{N:"number of grid cells, each with at most four edges"},example:`grid = [[0, 1], [0, 0]]
Output = 2`}],n=[{args:[[[0,1],[0,0]]],want:2},{args:[[[1]]],want:-1}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
