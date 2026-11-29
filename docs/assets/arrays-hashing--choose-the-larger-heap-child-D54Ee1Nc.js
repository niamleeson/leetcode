const e=`A zero-based array represents a binary tree. Given the index of a valid parent or leaf, return the index of its larger child, choosing the left on ties. Return −1 for a leaf.

**Examples**

\`\`\`text
nums = [1, 3, 8]
parent = 0
Output = 2
\`\`\`

\`\`\`text
nums = [9, 5]
parent = 0
Output = 1
\`\`\`

\`\`\`text
nums = [9]
parent = 0
Output = -1
\`\`\``,t=[{title:"Choose the larger heap child",intuition:"Children occupy consecutive slots. A parent that is too small must trade places with the larger child to protect the larger-at-the-top rule.",approach:"Find the two possible child positions. Otherwise return the left child position.",hints:["Check whether a child exists before comparing its value."],code:`function solve(nums, parent) {
    const left = 2 * parent + 1;
    const right = left + 1;
    if (left >= nums.length) {
        return -1;
    }
    if (right < nums.length && nums[right] > nums[left]) {
        return right;
    }
    return left;
}`,pythonCode:`def solve(nums, parent):
    left = 2 * parent + 1
    right = left + 1
    if left >= len(nums):
        return -1
    if right < len(nums) and nums[right] > nums[left]:
        return right
    return left`,englishPseudocode:{javascript:`FUNCTION choose the larger heap child
    Find the two possible child positions
    If even the left child is absent, report no child
    If the right child exists and is larger, return its position
    Otherwise return the left child position`,python:`FUNCTION choose the larger heap child
    Find the two possible child positions
    If even the left child is absent, report no child
    If the right child exists and is larger, return its position
    Otherwise return the left child position`},walkthrough:`For parent 0 in [1, 3, 8], the child positions are 1 and 2.
Their values are 3 and 8. Select the right child.
Return position 2.`,pythonWalkthrough:`For parent 0 in [1, 3, 8], the child positions are 1 and 2.
Their values are 3 and 8. Select the right child.
Return position 2.`,explanation:"Every parent with a right child also has a left child. Resolving ties to the left makes the answer deterministic.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nums = [1, 3, 8]
parent = 0
Output = 2`}],n=[{args:[[1,3,8],0],want:2},{args:[[9,5],0],want:1},{args:[[9],0],want:-1}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
