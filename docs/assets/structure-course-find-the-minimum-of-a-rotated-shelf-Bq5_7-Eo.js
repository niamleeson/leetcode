const e="A nonempty sorted sequence of distinct keys has been rotated. Return its smallest value in logarithmic time.\n\n**Examples**\n\n```text\nnums = [6, 8, 1, 4]\nOutput = 1\n```\n\n```text\nnums = [2]\nOutput = 2\n```",t=[{title:"Find the minimum of a rotated shelf",intuition:"With distinct keys, the side of the wrap is never ambiguous.",approach:"Compare the middle key with the final key of the surviving portion, retaining the side with the wrap.",hints:["Compare the middle key with the last surviving key."],code:`function solve(nums) {
    let lo = 0;
    let hi = nums.length - 1;
    while (lo < hi) {
        const mid = Math.floor((lo+hi)/2);
        if (nums[mid] > nums[hi]) lo = mid + 1;
        else hi = mid;
    }
    return nums[lo];
}`,pythonCode:`def solve(nums):
    lo, hi = 0, len(nums)-1
    while lo < hi:
        mid = (lo+hi)//2
        if nums[mid] > nums[hi]:
            lo = mid+1
        else:
            hi = mid
    return nums[lo]`,englishPseudocode:{javascript:`FUNCTION find the minimum of a rotated shelf
    Compare the middle key with the last surviving key.
        A larger middle key puts the wrap after it.
        Otherwise the minimum is at the middle or earlier.
    Return the last surviving value.`,python:`FUNCTION find the minimum of a rotated shelf
    Compare the middle key with the last surviving key.
        A larger middle key puts the wrap after it.
        Otherwise the minimum is at the middle or earlier.
    Return the last surviving value.`},walkthrough:`1. For [6, 8, 1, 4], middle 8 exceeds 4. Keep indices 2 through 3.
2. Middle 1 does not exceed 4, so keep index 2. Return 1.`,pythonWalkthrough:`1. For [6, 8, 1, 4], middle 8 exceeds 4. Keep indices 2 through 3.
2. Middle 1 does not exceed 4, so keep index 2. Return 1.`,explanation:"When no rotation occurred, the search still preserves the first position throughout.",timeComplexity:"O(log(N + 1))",spaceComplexity:"O(1)",variables:{N:"Number of row entries."},example:`nums = [6, 8, 1, 4]
Output = 1`}],n=[{args:[[6,8,1,4]],want:1},{args:[[2]],want:2}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
