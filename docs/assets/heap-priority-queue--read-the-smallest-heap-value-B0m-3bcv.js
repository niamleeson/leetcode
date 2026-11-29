const e="Given a nonempty array already arranged as a min-heap, return its smallest element.\n\n**Examples**\n\n```text\nheap = [2, 5, 3]\nOutput = 2\n```\n\n```text\nheap = [4]\nOutput = 4\n```",t=[{title:"Read the smallest heap value",intuition:"Every ancestor is at most its descendants, so the root is a global minimum.",approach:"Read the root directly.",hints:["A heap promises one particular value at slot zero."],code:`function solve(heap) {
    return heap[0];
}`,pythonCode:`def solve(heap):
    return heap[0]`,englishPseudocode:{javascript:`FUNCTION read the heap minimum
    Look at the root slot
    Return its value`,python:`FUNCTION read the heap minimum
    Look at the root slot
    Return its value`},walkthrough:`1. In min-heap [2,5,3], root 2 is at position 0.
2. Both children are at least 2.
3. Return 2.`,pythonWalkthrough:`1. In min-heap [2,5,3], root 2 is at position 0.
2. Both children are at least 2.
3. Return 2.`,explanation:"The rest of the array need not be sorted. The parent-child ordering alone establishes the root’s priority.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`heap = [2, 5, 3]
Output = 2`}],a=[{args:[[2,5,3]],want:2},{args:[[4]],want:4}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
