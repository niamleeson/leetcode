const n="Given a list with at least two entries, swap its first and last entries and return it.\n\n**Examples**\n\n```text\nnums = [2, 6, 9]\nOutput = [9, 6, 2]\n```\n\n```text\nnums = [1, 4]\nOutput = [4, 1]\n```",e=[{title:"Swap the two ends",intuition:"The last index is one below the number of entries. Its partner in a reversal is index zero.",approach:"Locate the final entry. Return the changed list.",hints:["Which index is occupied when a list contains three entries?"],code:`function solve(nums) {
    const last = nums.length - 1;
    [nums[0], nums[last]] = [nums[last], nums[0]];
    return nums;
}`,pythonCode:`def solve(nums):
    last = len(nums) - 1
    nums[0], nums[last] = nums[last], nums[0]
    return nums`,englishPseudocode:{javascript:`FUNCTION swap the two ends
    Locate the final entry
    Exchange the first entry with the final entry
    Return the changed list`,python:`FUNCTION swap the two ends
    Locate the final entry
    Exchange the first entry with the final entry
    Return the changed list`},walkthrough:`In [2, 6, 9] the last index is 2.
Exchange values 2 and 9, keeping 6 in place.
Return [9, 6, 2].`,pythonWalkthrough:`In [2, 6, 9] the last index is 2.
Exchange values 2 and 9, keeping 6 in place.
Return [9, 6, 2].`,explanation:"Saving both old entries before assigning either position preserves both values.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nums = [2, 6, 9]
Output = [9, 6, 2]`}],t=[{args:[[2,6,9]],want:[9,6,2]},{args:[[1,4]],want:[4,1]}],s={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,s as default,n as descriptionMarkdown,e as solutions};
