const e="Given a nonempty min-heap whose child subtrees are valid but whose root might be too large, restore the ordering. Prefer the left child when both children tie.\n\n**Examples**\n\n```text\nheap = [8, 3, 4, 6]\nOutput = [3, 6, 4, 8]\n```\n\n```text\nheap = [3]\nOutput = [3]\n```\n\n```text\nheap = [2, 4, 3]\nOutput = [2, 4, 3]\n```",t=[{title:"Sink a replacement root",intuition:"The promoted child must precede both its sibling and the parent value.",approach:"Move the smaller child up until the saved root fits.",hints:["If both children are smaller, which one can legally become their parent?"],code:`function solve(heap) {
    let i = 0;
    let value = heap[0];
    while ((2 * i) + 1 < heap.length) {
        let child = (2 * i) + 1;
        if (child + 1 < heap.length && heap[child + 1] < heap[child]) {
            child += 1;
        }
        if (value <= heap[child]) {
            break;
        }
        heap[i] = heap[child];
        i = child;
    }
    heap[i] = value;
    return heap;
}`,pythonCode:`def solve(heap):
    i = 0
    value = heap[0]
    while 2*i+1 < len(heap):
        child = 2*i+1
        if child+1 < len(heap) and heap[child+1] < heap[child]:
            child += 1
        if value <= heap[child]:
            break
        heap[i] = heap[child]
        i = child
    heap[i] = value
    return heap`,englishPseudocode:{javascript:`FUNCTION repair a root
    Save the root value and mark its slot open
    While the slot has a child:
        Choose the smaller child, preferring left on a tie
        If the saved value fits above that child, stop
        Otherwise promote the child and follow its old slot
    Put the saved value in the open slot and return the heap`,python:`FUNCTION repair a root
    Save the root value and mark its slot open
    While the slot has a child:
        Choose the smaller child, preferring left on a tie
        If the saved value fits above that child, stop
        Otherwise promote the child and follow its old slot
    Put the saved value in the open slot and return the heap`},walkthrough:`1. In [8,3,4,6], promote child 3 above 8.
2. At slot 1 promote child 6, then reach a leaf.
3. Place 8 there and return [3,6,4,8].`,pythonWalkthrough:`1. In [8,3,4,6], promote child 3 above 8.
2. At slot 1 promote child 6, then reach a leaf.
3. Place 8 there and return [3,6,4,8].`,explanation:"When removing the minimum, putting the final array element at the root creates exactly this repair problem.",timeComplexity:"O(log(N + 1))",spaceComplexity:"O(1)",variables:{N:"Number of input elements."},example:`heap = [8, 3, 4, 6]
Output = [3, 6, 4, 8]`}],n=[{args:[[8,3,4,6]],want:[3,6,4,8]},{args:[[3]],want:[3]},{args:[[2,4,3]],want:[2,4,3]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
