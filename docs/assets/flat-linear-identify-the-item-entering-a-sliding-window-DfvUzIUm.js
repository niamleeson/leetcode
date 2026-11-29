const e=`A valid window beginning at left has positive width and can slide right once. Return [leaving value, entering value].

**Examples**

\`\`\`text
nums = [4, 7, 1, 6]
left = 0
width = 3
Output = [4, 6]
\`\`\`

\`\`\`text
nums = [3, 3]
left = 0
width = 1
Output = [3, 3]
\`\`\``,t=[{title:"Identify the item entering a sliding window",intuition:"The item just beyond the old right boundary enters as the leftmost item leaves.",approach:"Read the value at the old start. Read the value immediately after the old window. Return them in leaving and entering order.",hints:["Does the old rightmost item stay in the window?"],code:`function solve(nums, left, width) {
    return [nums[left], nums[left + width]];
}`,pythonCode:`def solve(nums, left, width):
    return [nums[left], nums[left + width]]`,englishPseudocode:{javascript:`FUNCTION identify the item entering a sliding window
    Read the value at the old start
    Read the value immediately after the old window
    Return them in leaving and entering order`,python:`FUNCTION identify the item entering a sliding window
    Read the value at the old start
    Read the value immediately after the old window
    Return them in leaving and entering order`},walkthrough:`1. For [4,7,1,6] start at 0 with width 3. The old window is [4,7,1].
2. The new window is [7,1,6], so 4 leaves and 6 enters.
3. Return [4,6].`,pythonWalkthrough:`1. For [4,7,1,6] start at 0 with width 3. The old window is [4,7,1].
2. The new window is [7,1,6], so 4 leaves and 6 enters.
3. Return [4,6].`,explanation:"Remembering these two values is enough to update any aggregate that supports undoing the left item.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nums = [4, 7, 1, 6]
left = 0
width = 3
Output = [4, 6]`}],n=[{args:[[4,7,1,6],0,3],want:[4,6]},{args:[[3,3],0,1],want:[3,3]}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
