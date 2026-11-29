const e="Given a valid nonempty min-heap, remove its root, fill the hole with its former last element, and sink it. Prefer left on ties. Return [removed value, remaining heap].\n\n**Examples**\n\n```text\nheap = [1, 4, 3, 8]\nOutput = [1, [3, 4, 8]]\n```\n\n```text\nheap = [1]\nOutput = [1, []]\n```",n=[{title:"Remove the minimum and report the remaining heap",intuition:"Only one root-to-leaf path can be disturbed by moving the last leaf.",approach:"Save the original root, move the final leaf into its slot, and repair downward.",hints:["Save the root before removing the last occupied slot."],code:`function solve(heap) {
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
    const first = pop(heap);
    return [first, heap];
}`,pythonCode:`def solve(heap):
    first = heap[0]
    last = heap.pop()
    if heap:
        heap[0] = last
        i = 0
        while 2*i + 1 < len(heap):
            child = 2*i + 1
            if child + 1 < len(heap) and heap[child+1] < heap[child]:
                child += 1
            if heap[i] <= heap[child]:
                break
            heap[i], heap[child] = heap[child], heap[i]
            i = child
    return [first, heap]`,englishPseudocode:{javascript:`FUNCTION remove the minimum and report the remaining heap
    Save the root before removing the last occupied slot.
    If any nodes remain:
        Place the saved last value at the root.
        Exchange it with its smaller child until the order holds.
    Return the saved minimum and repaired heap.`,python:`FUNCTION remove the minimum and report the remaining heap
    Save the root before removing the last occupied slot.
    If any nodes remain:
        Place the saved last value at the root.
        Exchange it with its smaller child until the order holds.
    Return the saved minimum and repaired heap.`},walkthrough:`1. Remove 1 from [1, 4, 3, 8]. Move 8 to the root.
2. Choose the smaller child 3 and swap once. Return [1, [3, 4, 8]].`,pythonWalkthrough:`1. Remove 1 from [1, 4, 3, 8]. Move 8 to the root.
2. Choose the smaller child 3 and swap once. Return [1, [3, 4, 8]].`,explanation:"Taking the sole entry leaves no new root to repair.",timeComplexity:"O(log(N + 1))",spaceComplexity:"O(1)",variables:{N:"Number of values in the heap."},example:`heap = [1, 4, 3, 8]
Output = [1, [3, 4, 8]]`}],t=[{args:[[1,4,3,8]],want:[1,[3,4,8]]},{args:[[1]],want:[1,[]]}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
