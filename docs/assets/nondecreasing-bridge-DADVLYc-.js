const t="Write `solve(nums, left, right, pivot)`. The integer array `nums` is nonempty, and `pivot` is a valid zero-based index. The two supplied tables are correct for the original array: `left[i]` is the length of the non-decreasing run ending at `i`, and `right[i]` is the length of the non-decreasing run starting at `i`.\n\nOnly `nums[pivot]` may change. You may leave it alone or replace it with any integer. Return the greatest length of a contiguous non-decreasing subarray **containing `pivot`** that is possible. Use the supplied tables to answer in constant time. Positions count toward the length even when their values are equal.\n\n**Examples**\n\n```text\nnums = [1, 3, 8, 3, 4]\nleft = [1, 2, 3, 1, 2]\nright = [3, 2, 1, 2, 1]\npivot = 2\nOutput = 5\n```\n\n```text\nnums = [2, 4, 6, 0, 1, 2]\nleft = [1, 2, 3, 1, 2, 3]\nright = [3, 2, 1, 3, 2, 1]\npivot = 3\nOutput = 4\n```",e=[{title:"Fit one value between the neighboring runs",intuition:"A repaired run through the pivot may reach left, right, or both. To keep both neighbors, its new value must be at least the left neighbor and at most the right neighbor. For neighbors 3 and 3, choosing 3 works. For neighbors 6 and 1, that interval is empty.",approach:"Read the ending length immediately before the pivot and the starting length immediately after it. Count a missing side as zero. If both neighbors exist and are in order, add the two lengths plus one for the pivot. Otherwise add one to the longer available side.",hints:["Which entries still describe wholly untouched runs after the pivot changes?","Can you find an integer x with nums[pivot − 1] ≤ x ≤ nums[pivot + 1]?","If both sides cannot fit, which neighbor could you copy to keep the longer run?"],code:`function solve(nums, left, right, pivot) {
    const leftCount = pivot > 0 ? left[pivot - 1] : 0;
    const rightCount = pivot + 1 < nums.length ? right[pivot + 1] : 0;

    if (leftCount > 0 && rightCount > 0 && nums[pivot - 1] <= nums[pivot + 1]) {
        return leftCount + 1 + rightCount;
    }
    return 1 + Math.max(leftCount, rightCount);
}`,pythonCode:`def solve(nums, left, right, pivot):
    left_count = left[pivot - 1] if pivot > 0 else 0
    right_count = right[pivot + 1] if pivot + 1 < len(nums) else 0

    if left_count and right_count and nums[pivot - 1] <= nums[pivot + 1]:
        return left_count + 1 + right_count
    return 1 + max(left_count, right_count)`,englishPseudocode:{javascript:`FUNCTION find the best length through the pivot
    Read the ending length to its left, using zero at the first index.
    Read the starting length to its right, using zero at the last index.
    If both sides exist and the left neighbor is at most the right neighbor:
        Return left length + 1 + right length.
    Return 1 plus the longer available length.`,python:`FUNCTION find the best length through the pivot
    If there is a left neighbor, take its ending length. Use zero if it is absent.
    If there is a right neighbor, take its starting length. Use zero if it is absent.
    When both exist and their values allow a bridge, return their lengths plus one.
    Otherwise return the larger side plus one for the pivot.`},walkthrough:`nums = [1, 3, 8, 3, 4], pivot = 2.
leftCount = left[1] = 2 for [1, 3]. rightCount = right[3] = 2 for [3, 4].
The neighbors are 3 and 3. Choosing 3 at index 2 keeps both comparisons true.
The resulting run is [1, 3, 3, 3, 4]. Return 2 + 1 + 2 = 5.`,pythonWalkthrough:`For pivot = 2 in [1, 3, 8, 3, 4], take left_count = left[1] = 2 and right_count = right[3] = 2.
Both counts are positive. The neighbor test reads nums[1] <= nums[3], or 3 <= 3.
The replacement can equal 3. Return left_count + 1 + right_count = 5.`,explanation:"Every retained value to the left belongs to the run ending at pivot − 1. Every retained value to the right belongs to the run starting at pivot + 1. Ordered neighbors let the replacement equal the left neighbor and connect both whole runs. When the neighbors descend, even the nearest value on each side cannot coexist in one repaired run. Copying the neighbor on the longer side achieves the one-sided bound. With no neighbors, the answer is 1.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{pivot:"zero-based index of the only value that may change",left:"precomputed ending lengths",right:"precomputed starting lengths"},example:`nums = [1, 3, 8, 3, 4]
left = [1, 2, 3, 1, 2]
right = [3, 2, 1, 2, 1]
pivot = 2
Output = 5`}],n=[{args:[[1,3,8,3,4],[1,2,3,1,2],[3,2,1,2,1],2],want:5},{args:[[2,4,6,0,1,2],[1,2,3,1,2,3],[3,2,1,3,2,1],3],want:4},{args:[[8],[1],[1],0],want:1},{args:[[8,1,2,2,4],[1,1,2,3,4],[1,4,3,2,1],0],want:5},{args:[[1,3,4,-9],[1,2,3,1],[3,2,1,1],3],want:4},{args:[[7,0,2,3,3],[1,1,2,3,4],[1,4,3,2,1],1],want:4},{args:[[1,2,3,4,8,7,6,2],[1,2,3,4,5,1,1,1],[5,4,3,2,1,1,1,1],7],want:2},{args:[[2,3,14,5,7],[1,2,3,1,2],[3,2,1,2,1],2],want:5},{args:[[0,0,-1,-1],[1,2,1,2],[2,1,2,1],2],want:3},{args:[[2,6,10,6,8],[1,2,3,1,2],[3,2,1,2,1],2],want:5},{args:[[2,6,10,4,8],[1,2,3,1,2],[3,2,1,2,1],2],want:3}],i={question:"Imagine the two runs adjacent to the chosen position are both long. Before adding their lengths, what would you need to know about their values? Give the range of possible replacements and describe your best remaining choice if that range is empty.",answer:"The left neighbor sets the lower bound and the right neighbor sets the upper bound. If the bounds overlap, any integer between them works and the length is left count + 1 + right count. If the bounds cross, copy the neighbor on the longer side for 1 + its count. At an endpoint only the existing side contributes."},o={descriptionMarkdown:t,solutions:e,cases:n,designCheck:i};export{n as cases,o as default,t as descriptionMarkdown,i as designCheck,e as solutions};
