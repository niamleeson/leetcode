const e="Both child subtrees of a nonempty integer array already obey the max-heap rule. Only the root may be too small. Restore the rule and return the array, choosing the left child on ties.\n\n**Examples**\n\n```text\nnums = [1, 8, 4, 7]\nOutput = [8, 7, 4, 1]\n```\n\n```text\nnums = [5]\nOutput = [5]\n```\n\n```text\nnums = [9, 8, 4]\nOutput = [9, 8, 4]\n```",n=[{title:"Sink the root through a max heap",intuition:"Repair one parent-child relationship at a time. After a swap, the displaced smaller value can cause trouble only lower on that same path.",approach:"Begin at the root. Return the repaired heap.",hints:["After placing the larger child at the parent, which one position might still violate the rule?"],code:`function solve(nums) {
    let parent = 0;
    while (2 * parent + 1 < nums.length) {
        let child = 2 * parent + 1;
        const right = child + 1;
        if (right < nums.length && nums[right] > nums[child]) {
            child = right;
        }
        if (nums[parent] >= nums[child]) {
            break;
        }
        [nums[parent], nums[child]] = [nums[child], nums[parent]];
        parent = child;
    }
    return nums;
}`,pythonCode:`def solve(nums):
    parent = 0
    while 2 * parent + 1 < len(nums):
        child = 2 * parent + 1
        right = child + 1
        if right < len(nums) and nums[right] > nums[child]:
            child = right
        if nums[parent] >= nums[child]:
            break
        nums[parent], nums[child] = nums[child], nums[parent]
        parent = child
    return nums`,englishPseudocode:{javascript:`FUNCTION sink the root through a max heap
    Begin at the root
    While the current parent has children:
        Choose its larger child
        If the parent is already at least this large, finish
        Swap the parent with the child and follow the displaced value downward
    Return the repaired heap`,python:`FUNCTION sink the root through a max heap
    Begin at the root
    While the current parent has children:
        Choose its larger child
        If the parent is already at least this large, finish
        Swap the parent with the child and follow the displaced value downward
    Return the repaired heap`},walkthrough:`In [1, 8, 4, 7], compare root 1 with the larger child 8. Swap to [8, 1, 4, 7].
The displaced 1 has child 7. Swap to [8, 7, 4, 1].
Its new position is a leaf. Return [8, 7, 4, 1].`,pythonWalkthrough:`In [1, 8, 4, 7], compare root 1 with the larger child 8. Swap to [8, 1, 4, 7].
The displaced 1 has child 7. Swap to [8, 7, 4, 1].
Its new position is a leaf. Return [8, 7, 4, 1].`,explanation:"Each swap moves one level down a complete binary tree. Heapsort uses this repair after moving a root into its final sorted position.",timeComplexity:"O(log(N + 1))",spaceComplexity:"O(1)",variables:{N:"Number of values in the heap."},example:`nums = [1, 8, 4, 7]
Output = [8, 7, 4, 1]`}],t=[{args:[[1,8,4,7]],want:[8,7,4,1]},{args:[[5]],want:[5]},{args:[[9,8,4]],want:[9,8,4]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
