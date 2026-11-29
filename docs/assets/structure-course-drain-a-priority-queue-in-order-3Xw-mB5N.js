const e="Return every value of the supplied valid min-heap in service order.\n\n**Examples**\n\n```text\nheap = [1, 4, 3]\nOutput = [1, 3, 4]\n```\n\n```text\nheap = []\nOutput = []\n```",n=[{title:"Drain a priority queue in order",intuition:"Repeated root removal always exposes the minimum among the values still present.",approach:"Pop the root into an output list repeatedly until the heap is empty.",hints:["While entries remain."],code:`function solve(heap) {
    function sink(h, i) {
        while (2*i + 1 < h.length) {
            let child = 2*i + 1;
            if (child + 1 < h.length && h[child+1] < h[child]) child++;
            if (h[i] <= h[child]) break;
            [h[i], h[child]] = [h[child], h[i]];
            i = child;
        }
    }
    function pop(h) {
        const first = h[0];
        const last = h.pop();
        if (h.length) {
            h[0] = last;
            sink(h, 0);
        }
        return first;
    }
    const out = [];
    while (heap.length) out.push(pop(heap));
    return out;
}`,pythonCode:`def solve(heap):
    import heapq
    out = []
    while heap:
        out.append(heapq.heappop(heap))
    return out`,englishPseudocode:{javascript:`FUNCTION drain a priority queue in order
    While entries remain:
        Remove the current minimum, restore the heap and record the removed value.
    Return the entries in removal order.`,python:`FUNCTION drain a priority queue in order
    While entries remain:
        Remove the current minimum, restore the heap and record the removed value.
    Return the entries in removal order.`},walkthrough:`1. For [1, 4, 3], remove 1, leaving [3, 4].
2. Remove 3 and then 4. Return [1, 3, 4].`,pythonWalkthrough:`1. For [1, 4, 3], remove 1, leaving [3, 4].
2. Remove 3 and then 4. Return [1, 3, 4].`,explanation:"Duplicates produce separate service events, just as they occupied separate heap slots.",timeComplexity:"O((N + 1) × log(N + 2))",spaceComplexity:"O(N + 1)",variables:{N:"Number of values in the heap."},example:`heap = [1, 4, 3]
Output = [1, 3, 4]`}],t=[{args:[[1,4,3]],want:[1,3,4]},{args:[[]],want:[]}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
