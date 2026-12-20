const t=`Only \`nums[pivot]\` may change. Keep it or replace it with any integer. Return the **length of the longest non-decreasing run that includes this index**.

Write \`solve(nums, left, right, pivot)\` using the previous tables in O(1) time. Indices start at 0.

**Examples**

\`\`\`text
nums = [1, 3, 8, 3, 4]
left = [1, 2, 3, 1, 2]
right = [3, 2, 1, 2, 1]
pivot = 2
Output = 5
\`\`\`

Change 8 to 3. All five values now fit.

\`\`\`text
nums = [2, 4, 6, 0, 1, 2]
left = [1, 2, 3, 1, 2, 3]
right = [3, 2, 1, 3, 2, 1]
pivot = 3
Output = 4
\`\`\`

Change 0 to 6. The best run is \`[2, 4, 6, 6]\`.`,e=[{title:"Compare the two neighbors",intuition:"The tables tell you how long each side is. The values beside the pivot tell you whether the two sides can join.",approach:"Read left[pivot − 1] and right[pivot + 1], using 0 for a missing side. If both neighbors exist and the left value is smaller or equal, add both counts plus 1. Otherwise add 1 to the larger count.",hints:["Ignore the old pivot value.","Try copying the left neighbor. Does the run still reach the right neighbor?"],code:`function solve(nums, left, right, pivot) {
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
    Otherwise return the larger side plus one for the pivot.`},walkthrough:`1. At index 2, the 8 sits between two 3s.
2. Replacing 8 with 3 connects [1, 3] and [3, 4].
3. The counts are left[1] = 2 and right[3] = 2. Return 2 + 1 + 2 = 5.`,pythonWalkthrough:`1. At index 2, the 8 sits between two 3s.
2. Replacing 8 with 3 connects [1, 3] and [3, 4].
3. The counts are left[1] = 2 and right[3] = 2. Return 2 + 1 + 2 = 5.`,explanation:"When the neighbors are in order, copying the left one always works. If they are out of order, no number can connect them. At either end, copy the only neighbor. A single value gives length 1.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{pivot:"zero-based index of the only value that may change",left:"precomputed ending lengths",right:"precomputed starting lengths"},example:`nums = [1, 3, 8, 3, 4]
left = [1, 2, 3, 1, 2]
right = [3, 2, 1, 2, 1]
pivot = 2
Output = 5`}],n=[{args:[[1,3,8,3,4],[1,2,3,1,2],[3,2,1,2,1],2],want:5},{args:[[2,4,6,0,1,2],[1,2,3,1,2,3],[3,2,1,3,2,1],3],want:4},{args:[[8],[1],[1],0],want:1},{args:[[8,1,2,2,4],[1,1,2,3,4],[1,4,3,2,1],0],want:5},{args:[[1,3,4,-9],[1,2,3,1],[3,2,1,1],3],want:4},{args:[[7,0,2,3,3],[1,1,2,3,4],[1,4,3,2,1],1],want:4},{args:[[1,2,3,4,8,7,6,2],[1,2,3,4,5,1,1,1],[5,4,3,2,1,1,1,1],7],want:2},{args:[[2,3,14,5,7],[1,2,3,1,2],[3,2,1,2,1],2],want:5},{args:[[0,0,-1,-1],[1,2,1,2],[2,1,2,1],2],want:3},{args:[[2,6,10,6,8],[1,2,3,1,2],[3,2,1,2,1],2],want:5},{args:[[2,6,10,4,8],[1,2,3,1,2],[3,2,1,2,1],2],want:3}],i={question:"Can one number fit between 6 and 1 without a drop?",answer:"No. It would have to be at least 6 and at most 1. You can only extend one side."},o={descriptionMarkdown:t,solutions:e,cases:n,designCheck:i};export{n as cases,o as default,t as descriptionMarkdown,i as designCheck,e as solutions};
