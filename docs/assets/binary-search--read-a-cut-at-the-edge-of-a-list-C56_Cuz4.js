const t=`A cut splits a sorted list before slot cut, with zero through the list length allowed. Return [last value on the left,first value on the right], using null for a missing neighbor.

**Examples**

\`\`\`text
nums = [4, 7]
cut = 0
Output = [null, 4]
\`\`\`

\`\`\`text
nums = [4, 7]
cut = 2
Output = [7, null]
\`\`\`

\`\`\`text
nums = []
cut = 0
Output = [null, null]
\`\`\``,n=[{title:"Read a cut at the edge of a list",intuition:"There is a valid cut even when an entire list contributes no values to one half.",approach:"Read boundary values only when that side contains an element.",hints:["A cut names the first right slot, which may be just past the array."],code:`function solve(nums, cut) {
    let left = null;
    let right = null;
    if (cut > 0) {
        left = nums[cut - 1];
    }
    if (cut < nums.length) {
        right = nums[cut];
    }
    return [left, right];
}`,pythonCode:`def solve(nums, cut):
    left = None
    right = None
    if cut > 0:
        left = nums[cut-1]
    if cut < len(nums):
        right = nums[cut]
    return [left,right]`,englishPseudocode:{javascript:`FUNCTION read neighbors at a cut
    Begin with both sides marked missing
    If the cut has a left neighbor, read the final left value
    If it has a right neighbor, read the first right value
    Return the pair of boundary values`,python:`FUNCTION read neighbors at a cut
    Begin with both sides marked missing
    If the cut has a left neighbor, read the final left value
    If it has a right neighbor, read the first right value
    Return the pair of boundary values`},walkthrough:`1. For [4,7] cut at 0, the whole list stays on the right.
2. No value exists to the left, and 4 is the first on the right.
3. Return [null,4].`,pythonWalkthrough:`1. For [4,7] cut at 0, the whole list stays on the right.
2. No value exists to the left, and 4 is the first on the right.
3. Return [null,4].`,explanation:"In median search a missing left neighbor imposes no lower bound, and a missing right neighbor imposes no upper bound.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nums = [4, 7]
cut = 0
Output = [null, 4]`}],e=[{args:[[4,7],0],want:[null,4]},{args:[[4,7],2],want:[7,null]},{args:[[],0],want:[null,null]}],s={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,s as default,t as descriptionMarkdown,n as solutions};
