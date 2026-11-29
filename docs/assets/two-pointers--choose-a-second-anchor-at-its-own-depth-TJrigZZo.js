const t=`In a sorted array, first is a fixed anchor and j is a later candidate for the second anchor. Return true if this second position should be tried. Adjacent equal values may be skipped only after a second-anchor candidate was already tried for this same first anchor.

**Examples**

\`\`\`text
nums = [2, 2, 2, 2, 2]
first = 0
j = 1
Output = true
\`\`\`

\`\`\`text
nums = [2, 2, 2, 2, 2]
first = 0
j = 2
Output = false
\`\`\`

\`\`\`text
nums = [1, 2, 2, 3, 3]
first = 1
j = 3
Output = true
\`\`\``,e=[{title:"Choose a second anchor at its own depth",intuition:"Duplicate suppression applies among choices for the same role, not across different roles in a valid answer.",approach:"Accept the first candidate at the current depth before testing equality with its predecessor.",hints:["Where did the inner loop begin for this particular outer anchor?"],code:`function solve(nums, first, j) {
    if (j === first + 1) {
        return true;
    }
    return nums[j] !== nums[j - 1];
}`,pythonCode:`def solve(nums, first, j):
    if j == first+1:
        return True
    return nums[j] != nums[j-1]`,englishPseudocode:{javascript:`FUNCTION test the second anchor
    If this is the first possible second position, allow it
    Otherwise allow it only if its value differs from the previously tried second position
    Return the decision`,python:`FUNCTION test the second anchor
    If this is the first possible second position, allow it
    Otherwise allow it only if its value differs from the previously tried second position
    Return the decision`},walkthrough:`1. In [2,2,2,2,2], first is 0 and j is 1.
2. This is the first second position. It may equal the first anchor and still use a distinct index.
3. Return true. With the same first anchor, j=2 would repeat the second choice and return false.`,pythonWalkthrough:`1. In [2,2,2,2,2], first is 0 and j is 1.
2. This is the first second position. It may equal the first anchor and still use a distinct index.
3. Return true. With the same first anchor, j=2 would repeat the second choice and return false.`,explanation:"With four equal values, both fixed anchors and both pointers may use the same value from four different indices.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nums = [2, 2, 2, 2, 2]
first = 0
j = 1
Output = true`}],n=[{args:[[2,2,2,2,2],0,1],want:!0},{args:[[2,2,2,2,2],0,2],want:!1},{args:[[1,2,2,3,3],1,3],want:!0}],s={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,s as default,t as descriptionMarkdown,e as solutions};
