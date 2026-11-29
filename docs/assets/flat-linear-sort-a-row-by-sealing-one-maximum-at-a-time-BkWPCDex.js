const e="Sort an integer row in place using a max heap and return the row. First repair subtrees from bottom to top. Then seal one maximum at the end of the shrinking active prefix each time.\n\n**Examples**\n\n```text\nnums = [2, 4, 1]\nOutput = [1, 2, 4]\n```\n\n```text\nnums = []\nOutput = []\n```",n=[{args:[[2,4,1]],want:[1,2,4]},{args:[[]],want:[]}],t=[{title:"Sort a row by sealing one maximum at a time",intuition:"A max heap puts a largest value at its root. Swapping that root into the last active slot fixes it there permanently.",approach:"Define a repair for one root inside the active prefix. Repair every parent from the last parent back to the root. For each final slot from right to left. Return the sorted row.",hints:["Which indices must the repair helper ignore after a maximum has been sealed?"],code:`function solve(nums) {
    function sink(root, end) {
        while (2 * root + 1 < end) {
            let child = 2 * root + 1;
            if (child + 1 < end && nums[child + 1] > nums[child]) child++;
            if (nums[root] >= nums[child]) break;
            [nums[root], nums[child]] = [nums[child], nums[root]];
            root = child;
        }
    }
    for (let root = Math.floor(nums.length / 2) - 1; root >= 0; root--) sink(root, nums.length);
    for (let end = nums.length - 1; end > 0; end--) {
        [nums[0], nums[end]] = [nums[end], nums[0]];
        sink(0, end);
    }
    return nums;
}`,pythonCode:`def solve(nums):
    def sink(root, end):
        while 2 * root + 1 < end:
            child = 2 * root + 1
            if child + 1 < end and nums[child + 1] > nums[child]:
                child += 1
            if nums[root] >= nums[child]:
                break
            nums[root], nums[child] = nums[child], nums[root]
            root = child
    for root in range(len(nums) // 2 - 1, -1, -1):
        sink(root, len(nums))
    for end in range(len(nums) - 1, 0, -1):
        nums[0], nums[end] = nums[end], nums[0]
        sink(0, end)
    return nums`,englishPseudocode:{javascript:`FUNCTION sort a row by sealing one maximum at a time
    Define a repair for one root inside the active prefix:
        While it has a child, choose the larger available child
        Stop if the root already dominates that child
        Otherwise swap them and continue at the child
    Repair every parent from the last parent back to the root
    For each final slot from right to left:
        Move the root maximum into that slot and repair the shortened heap
    Return the sorted row`,python:`FUNCTION sort a row by sealing one maximum at a time
    Define a repair for one root inside the active prefix:
        While it has a child, choose the larger available child
        Stop if the root already dominates that child
        Otherwise swap them and continue at the child
    Repair every parent from the last parent back to the root
    For each final slot from right to left:
        Move the root maximum into that slot and repair the shortened heap
    Return the sorted row`},walkthrough:`1. Starting with [2,4,1], repair parent 0 by exchanging 2 with larger child 4. The heap is [4,2,1].
2. Move 4 to slot 2. In the active prefix [1,2], exchange 1 and 2. Now the row is [2,1,4].
3. Move 2 to slot 1. The prefix of length one needs no repair. Return [1,2,4].`,pythonWalkthrough:`1. Starting with [2,4,1], repair parent 0 by exchanging 2 with larger child 4. The heap is [4,2,1].
2. Move 4 to slot 2. In the active prefix [1,2], exchange 1 and 2. Now the row is [2,1,4].
3. Move 2 to slot 1. The prefix of length one needs no repair. Return [1,2,4].`,explanation:"Bottom-up construction makes both child subtrees valid before their parent is repaired. The sorted suffix lies outside every subsequent repair.",timeComplexity:"O(N log(N + 1))",spaceComplexity:"O(1)",variables:{N:"number of values"},example:`nums = [2, 4, 1]
Output = [1, 2, 4]`}],o={descriptionMarkdown:e,cases:n,solutions:t};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
