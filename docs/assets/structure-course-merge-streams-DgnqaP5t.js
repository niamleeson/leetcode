const e="streams is a list of sorted integer lists. Return one sorted list containing every entry, including duplicates. Keep only the current head of each nonempty stream in the priority queue.\n\n**Examples**\n\n```text\nstreams = [[1, 4], [], [2, 3]]\nOutput = [1, 2, 3, 4]\n```\n\n```text\nstreams = [[], []]\nOutput = []\n```",n=[{title:"Merge complete sorted streams by their heads",intuition:"Every value hidden behind a stream’s head is at least as large as that head.",hints:["Which stream needs to advance after one value is emitted?"],approach:"Keep one heap entry per active stream, remembering where its replacement will come from.",explanation:"The smallest visible head is the smallest unused value overall. Replacing it restores that invariant.",code:`function solve(streams) {
    const heads = new MinHeap();
    for (let s = 0; s < streams.length; s++) {
        if (streams[s].length) heads.push([streams[s][0], s, 0]);
    }
    const result = [];
    while (heads.size) {
        const [value, s, i] = heads.pop();
        result.push(value);
        const next = i + 1;
        if (next < streams[s].length) heads.push([streams[s][next], s, next]);
    }
    return result;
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
}`,pythonCode:`def solve(streams):
    from heapq import heappush, heappop
    heads = []
    for s, stream in enumerate(streams):
        if stream:
            heappush(heads, (stream[0], s, 0))
    result = []
    while heads:
        value, s, i = heappop(heads)
        result.append(value)
        following = i + 1
        if following < len(streams[s]):
            heappush(heads, (streams[s][following], s, following))
    return result`,englishPseudocode:{javascript:`FUNCTION merge complete sorted streams by their heads
    Queue the first value and its position from every nonempty stream
    While a head is waiting:
        Emit the smallest waiting value
        Advance only its own stream and queue the following value, if present
    Return the merged values

FUNCTION add to the minimum heap
    Place the entry at the end
    While its parent has a larger priority, swap them and continue upward

FUNCTION remove the minimum
    Save the current root, then move the last entry into its slot if present
    While a child has a smaller priority, swap with the smaller child and continue downward
    Return the saved root`,python:`FUNCTION merge complete sorted streams by their heads
    Queue the first value and its position from every nonempty stream
    While a head is waiting:
        Emit the smallest waiting value
        Advance only its own stream and queue the following value, if present
    Return the merged values`},walkthrough:"For [[1,4],[],[2,3]], queue heads 1 and 2. Emit 1 and add 4. Emit 2 and add 3. Emit 3, then 4. Neither has a replacement. Return [1,2,3,4].",pythonWalkthrough:"For [[1,4],[],[2,3]], queue heads 1 and 2. Emit 1 and add 4. Emit 2 and add 3. Emit 3, then 4. Neither has a replacement. Return [1,2,3,4].",timeComplexity:"O(K + N log(K + 2))",spaceComplexity:"O(N + K)",variables:{K:"number of streams",N:"total number of output values"},example:`streams = [[1, 4], [], [2, 3]]
Output = [1, 2, 3, 4]`}],t=[{args:[[[1,4],[],[2,3]]],want:[1,2,3,4]},{args:[[[],[]]],want:[]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
