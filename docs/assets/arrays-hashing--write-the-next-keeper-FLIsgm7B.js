const e=`An array already has a kept prefix of length used. Place value immediately after that prefix and return the updated array. There is at least one free slot.

**Examples**

\`\`\`text
nums = [8, 0, 0]
used = 1
value = 5
Output = [8, 5, 0]
\`\`\`

\`\`\`text
nums = [0]
used = 0
value = 4
Output = [4]
\`\`\``,t=[{title:"Write the next keeper",intuition:"A count of kept entries doubles as the position of the next available slot.",approach:"Find the first position after the kept prefix. Return the array.",hints:["Which index follows a prefix containing one value?"],code:`function solve(nums, used, value) {
    nums[used] = value;
    return nums;
}`,pythonCode:`def solve(nums, used, value):
    nums[used] = value
    return nums`,englishPseudocode:{javascript:`FUNCTION write the next keeper
    Find the first position after the kept prefix
    Write the new value there
    Return the array`,python:`FUNCTION write the next keeper
    Find the first position after the kept prefix
    Write the new value there
    Return the array`},walkthrough:`The kept prefix of [8, 0, 0] has one value, 8.
Write 5 at position 1 and leave position 2 alone.
Return [8, 5, 0].`,pythonWalkthrough:`The kept prefix of [8, 0, 0] has one value, 8.
Write 5 at position 1 and leave position 2 alone.
Return [8, 5, 0].`,explanation:"The prefix uses positions zero through one less than its length. Writing at its length appends one logical entry.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nums = [8, 0, 0]
used = 1
value = 5
Output = [8, 5, 0]`}],n=[{args:[[8,0,0],1,5],want:[8,5,0]},{args:[[0],0,4],want:[4]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
