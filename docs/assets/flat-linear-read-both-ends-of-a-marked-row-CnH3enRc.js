const t=`Given valid inclusive endpoints in a nonempty integer row, return the two endpoint values in left-to-right order. A one-slot interval reports its value twice.

**Examples**

\`\`\`text
nums = [8, 3, 5, 1]
left = 1
right = 3
Output = [3, 1]
\`\`\`

\`\`\`text
nums = [7]
left = 0
right = 0
Output = [7, 7]
\`\`\``,e=[{title:"Read both ends of a marked row",intuition:"The endpoints name the items currently available to the two pointers.",approach:"Read the value at the left boundary. Read the value at the right boundary. Return the pair in that order.",hints:["Do you need to inspect anything in between?"],code:`function solve(nums, left, right) {
    return [nums[left], nums[right]];
}`,pythonCode:`def solve(nums, left, right):
    return [nums[left], nums[right]]`,englishPseudocode:{javascript:`FUNCTION read both ends of a marked row
    Read the value at the left boundary
    Read the value at the right boundary
    Return the pair in that order`,python:`FUNCTION read both ends of a marked row
    Read the value at the left boundary
    Read the value at the right boundary
    Return the pair in that order`},walkthrough:`1. For [8, 3, 5, 1] use positions 1 and 3.
2. Position 1 holds 3. Position 3 holds 1.
3. Return [3, 1].`,pythonWalkthrough:`1. For [8, 3, 5, 1] use positions 1 and 3.
2. Position 1 holds 3. Position 3 holds 1.
3. Return [3, 1].`,explanation:"Interior values cannot change either endpoint lookup.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nums = [8, 3, 5, 1]
left = 1
right = 3
Output = [3, 1]`}],n=[{args:[[8,3,5,1],1,3],want:[3,1]},{args:[[7],0,0],want:[7,7]}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
