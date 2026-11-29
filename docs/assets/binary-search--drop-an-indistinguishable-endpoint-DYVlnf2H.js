const e=`A rotated nondecreasing list has equal values at its middle and right boundary. Given those indices, return true if the middle already matches the target, else return false to indicate that the right endpoint can safely be dropped.

**Examples**

\`\`\`text
nums = [2, 2, 3, 2]
mid = 1
hi = 3
target = 3
Output = false
\`\`\`

\`\`\`text
nums = [2, 2, 3, 2]
mid = 1
hi = 3
target = 2
Output = true
\`\`\``,t=[{title:"Drop an indistinguishable endpoint",intuition:"Equal endpoints can hide the rotation, but an endpoint known to miss is safe to discard.",approach:"Check for a match before discarding one copy of the repeated value.",hints:["The endpoint has the same value you already inspected."],code:`function solve(nums, mid, hi, target) {
    return nums[mid] === target;
}`,pythonCode:`def solve(nums, mid, hi, target):
    return nums[mid] == target`,englishPseudocode:{javascript:`FUNCTION resolve equal endpoints
    Compare the repeated value at the middle with the target
    Return true for a hit; otherwise the equal right endpoint can be discarded`,python:`FUNCTION resolve equal endpoints
    Compare the repeated value at the middle with the target
    Return true for a hit; otherwise the equal right endpoint can be discarded`},walkthrough:`1. In [2,2,3,2], middle slot 1 and final slot 3 both hold 2.
2. Target 3 differs from the repeated value.
3. Return false. Removing the final 2 preserves the 3.`,pythonWalkthrough:`1. In [2,2,3,2], middle slot 1 and final slot 3 both hold 2.
2. Target 3 differs from the repeated value.
3. Return false. Removing the final 2 preserves the 3.`,explanation:"Losing one endpoint can be the only certain progress, so duplicate-heavy searches may take linear time.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nums = [2, 2, 3, 2]
mid = 1
hi = 3
target = 3
Output = false`}],n=[{args:[[2,2,3,2],1,3,3],want:!1},{args:[[2,2,3,2],1,3,2],want:!0}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
