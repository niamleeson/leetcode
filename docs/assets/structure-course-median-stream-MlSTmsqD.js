const e="A short stream emits integer readings. Return the median after each arrival. For an even number of readings use the average of the two middle values. Keep the smaller half and the larger half in separate heaps.\n\n**Examples**\n\n```text\nreadings = [5, 1, 4]\nOutput = [5.0, 3.0, 4.0]\n```\n\n```text\nreadings = []\nOutput = []\n```",n=[{title:"Report the median after every reading",intuition:"Keeping the two halves ordered and balanced exposes the middle values at their boundaries.",hints:["Which root becomes the middle when the lower half holds one extra entry?"],approach:"Use negative priorities in the lower heap so its largest actual value is easiest to remove.",explanation:"After moving a boundary value, every lower value is at most every upper value. Rebalancing then guarantees that their roots are the middle positions.",code:`function solve(readings) {
    const low = new MinHeap(), high = new MinHeap();
    const medians = [];
    for (const x of readings) {
        low.push([-x]);
        high.push([-low.pop()[0]]);
        if (high.size > low.size) low.push([-high.pop()[0]]);
        const lower = -low.heap[0][0];
        medians.push(low.size === high.size ? (lower + high.heap[0][0]) / 2 : lower);
    }
    return medians;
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
}`,pythonCode:`def solve(readings):
    from heapq import heappush, heappop
    low, high = [], []
    medians = []
    for x in readings:
        heappush(low, -x)
        heappush(high, -heappop(low))
        if len(high) > len(low):
            heappush(low, -heappop(high))
        lower = -low[0]
        medians.append((lower + high[0]) / 2 if len(low) == len(high) else lower)
    return medians`,englishPseudocode:{javascript:`FUNCTION report the median after every reading
    For each arriving reading:
        Add it to the lower half using reversed priority
        Move the lower half’s greatest reading across to restore key order
        If the upper half is larger, move its smallest reading back
        Record the lower boundary alone for an odd count, or average both boundaries for an even count
    Return all recorded medians

FUNCTION add to the minimum heap
    Place the entry at the end
    While its parent has a larger priority, swap them and continue upward

FUNCTION remove the minimum
    Save the current root, then move the last entry into its slot if present
    While a child has a smaller priority, swap with the smaller child and continue downward
    Return the saved root`,python:`FUNCTION report the median after every reading
    For each arriving reading:
        Add it to the lower half using reversed priority
        Move the lower half’s greatest reading across to restore key order
        If the upper half is larger, move its smallest reading back
        Record the lower boundary alone for an odd count, or average both boundaries for an even count
    Return all recorded medians`},walkthrough:"For [5,1,4], arrival 5 leaves lower [5], upper [], median 5. After 1 the halves are [1] and [5], median 3. After 4 they contain lower [1,4] and upper [5], median 4. Return [5,3,4].",pythonWalkthrough:"For [5,1,4], arrival 5 leaves lower [5], upper [], median 5. After 1 the halves are [1] and [5], median 3. After 4 they contain lower [1,4] and upper [5], median 4. Return [5,3,4].",timeComplexity:"O(N log(N + 2))",spaceComplexity:"O(N)",variables:{N:"number of readings"},example:`readings = [5, 1, 4]
Output = [5.0, 3.0, 4.0]`}],a=[{args:[[5,1,4]],want:[5,3,4]},{args:[[]],want:[]}],t={descriptionMarkdown:e,solutions:n,cases:a};export{a as cases,t as default,e as descriptionMarkdown,n as solutions};
