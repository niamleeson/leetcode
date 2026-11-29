const e="The values strictly increase to one peak and then strictly decrease. Either side can be empty. Given a nonempty list, return its peak index.\n\n**Examples**\n\n```text\nnums = [1, 3, 6, 4, 2]\nOutput = 2\n```\n\n```text\nnums = [7]\nOutput = 0\n```",n=[{title:"Find the peak of a complete mountain",intuition:"On a strict ascent the peak is farther right. The first point on a descent can still be the peak.",hints:["Why does a descent keep the middle index itself?"],approach:"Compare adjacent values to choose the half that still contains the peak.",explanation:"With lo below hi the lower midpoint always has a valid next neighbor. Each new range gets smaller and still contains the peak.",code:`function solve(nums) {
    let lo = 0, hi = nums.length - 1;
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (nums[mid] < nums[mid + 1]) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}`,pythonCode:`def solve(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < nums[mid + 1]:
            lo = mid + 1
        else:
            hi = mid
    return lo`,englishPseudocode:{javascript:`FUNCTION find the peak of a complete mountain
    Keep both ends of the possible peak range
    While the range contains two or more positions:
        Compare the middle value with its right neighbor
        On an ascent keep only later positions
        On a descent keep the middle as a possible peak and remove later positions
    Return the remaining position`,python:`FUNCTION find the peak of a complete mountain
    Keep both ends of the possible peak range
    While the range contains two or more positions:
        Compare the middle value with its right neighbor
        On an ascent keep only later positions
        On a descent keep the middle as a possible peak and remove later positions
    Return the remaining position`},walkthrough:"For [1,3,6,4,2], compare 6 with 4 and keep indices 0 through 2. Compare 3 with 6 and keep index 2. Return 2.",pythonWalkthrough:"For [1,3,6,4,2], compare 6 with 4 and keep indices 0 through 2. Compare 3 with 6 and keep index 2. Return 2.",timeComplexity:"O(log(N + 1))",spaceComplexity:"O(1)",variables:{N:"number of values"},example:`nums = [1, 3, 6, 4, 2]
Output = 2`}],t=[{args:[[1,3,6,4,2]],want:2},{args:[[7]],want:0}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
