const e=`Given an integer array and a valid index, move the value there to its home index, one below its value, in one swap. Leave the array as is if the value has no home or its home already holds that value. Return the array.

**Examples**

\`\`\`text
nums = [3, 1, 2]
i = 0
Output = [2, 1, 3]
\`\`\`

\`\`\`text
nums = [2, 2]
i = 0
Output = [2, 2]
\`\`\`

\`\`\`text
nums = [-1]
i = 0
Output = [-1]
\`\`\``,n=[{title:"Place a positive value in its home slot",intuition:"Values one through the array length each have exactly one possible home. Correctly placed values act as presence markers.",approach:"Read the value at the chosen position. Return the arrangement.",hints:["What must you check if the same value occurs twice?"],code:`function solve(nums, i) {
    const value = nums[i];
    if (value < 1 || value > nums.length) {
        return nums;
    }
    const home = value - 1;
    if (nums[home] !== value) {
        [nums[i], nums[home]] = [nums[home], nums[i]];
    }
    return nums;
}`,pythonCode:`def solve(nums, i):
    value = nums[i]
    if value < 1 or value > len(nums):
        return nums
    home = value - 1
    if nums[home] != value:
        nums[i], nums[home] = nums[home], nums[i]
    return nums`,englishPseudocode:{javascript:`FUNCTION place a positive value in its home slot
    Read the value at the chosen position
    If it has no slot in this array, return the current arrangement
    Locate its home
    If its home lacks the value, swap the two entries
    Return the arrangement`,python:`FUNCTION place a positive value in its home slot
    Read the value at the chosen position
    If it has no slot in this array, return the current arrangement
    Locate its home
    If its home lacks the value, swap the two entries
    Return the arrangement`},walkthrough:`At index 0 in [3, 1, 2], the value is 3.
Its home is index 2, which holds 2.
Swap them and return [2, 1, 3].`,pythonWalkthrough:`At index 0 in [3, 1, 2], the value is 3.
Its home is index 2, which holds 2.
Swap them and return [2, 1, 3].`,explanation:"A productive swap fills a previously unfilled home. Skipping duplicate copies prevents swapping forever.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nums = [3, 1, 2]
i = 0
Output = [2, 1, 3]`}],t=[{args:[[3,1,2],0],want:[2,1,3]},{args:[[2,2],0],want:[2,2]},{args:[[-1],0],want:[-1]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
