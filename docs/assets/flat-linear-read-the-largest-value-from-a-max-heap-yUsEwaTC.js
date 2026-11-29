const e="A nonempty array already satisfies the max-heap rule: every parent is at least as large as its children. Return one largest value without scanning the array.\n\n**Examples**\n\n```text\nheap = [9, 7, 8, 1]\nOutput = 9\n```\n\n```text\nheap = [4]\nOutput = 4\n```",t=[{args:[[9,7,8,1]],want:9},{args:[[4]],want:4}],a=[{title:"Read the largest value from a max heap",intuition:"The root dominates every descendant through its chain of parents.",approach:"Read the root in the first slot. Return the value at that slot.",hints:["Where is the root of an array-backed heap?"],code:`function solve(heap) {
    return heap[0];
}`,pythonCode:`def solve(heap):
    return heap[0]`,englishPseudocode:{javascript:`FUNCTION read the largest value from a max heap
    Read the root in the first slot
    Return the value at that slot`,python:`FUNCTION read the largest value from a max heap
    Read the root in the first slot
    Return the value at that slot`},walkthrough:`1. The heap [9,7,8,1] has root 9.
2. Since no child can exceed its parent, return 9.`,pythonWalkthrough:`1. The heap [9,7,8,1] has root 9.
2. Since no child can exceed its parent, return 9.`,explanation:"The same first-slot lookup returns the smallest value in a min heap. The stated heap rule determines what the root represents.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`heap = [9, 7, 8, 1]
Output = 9`}],n={descriptionMarkdown:e,cases:t,solutions:a};export{t as cases,n as default,e as descriptionMarkdown,a as solutions};
