const e="Given a strict mountain array with an interior peak, return the peak index by comparing adjacent values.\n\n**Examples**\n\n```text\nnums = [1, 4, 8, 6, 3]\nOutput = 2\n```\n\n```text\nnums = [1, 2, 1]\nOutput = 1\n```",n=[{title:"Locate the turn in a mountain",intuition:"A rising slope rules out all positions through the midpoint as possible peaks.",approach:"Use the local slope to halve the possible peak positions.",hints:["Read one neighbor to determine slope."],code:`function solve(nums) {
    let lo = 0;
    let hi = nums.length - 1;
    while (lo < hi) {
        let mid = Math.floor((lo + hi) / (2));
        if (nums[mid] < nums[mid + 1]) {
            lo = mid + 1;
        } else {
            hi = mid;
        }
    }
    return lo;
}`,pythonCode:`def solve(nums):
    lo = 0
    hi = len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < nums[mid+1]:
            lo = mid + 1
        else:
            hi = mid
    return lo`,englishPseudocode:{javascript:`FUNCTION find the top of a mountain
    While several peak positions remain:
        Read the step from the middle to its right neighbor
        If the step climbs, keep the right side
        If the step falls, keep the middle and its left side
    Return the last remaining slot`,python:`FUNCTION find the top of a mountain
    While several peak positions remain:
        Read the step from the middle to its right neighbor
        If the step climbs, keep the right side
        If the step falls, keep the middle and its left side
    Return the last remaining slot`},walkthrough:`1. For [1,4,8,6,3], slot 2 falls toward 6, so keep slots 0–2.
2. Slot 1 climbs toward 8, so keep slots 2–2.
3. Return peak slot 2.`,pythonWalkthrough:`1. For [1,4,8,6,3], slot 2 falls toward 6, so keep slots 0–2.
2. Slot 1 climbs toward 8, so keep slots 2–2.
3. Return peak slot 2.`,explanation:"After finding the peak, each side is monotone. A target search on the descending side reverses its comparison direction.",timeComplexity:"O(log N)",spaceComplexity:"O(1)",variables:{N:"Number of input elements."},example:`nums = [1, 4, 8, 6, 3]
Output = 2`}],t=[{args:[[1,4,8,6,3]],want:2},{args:[[1,2,1]],want:1}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
