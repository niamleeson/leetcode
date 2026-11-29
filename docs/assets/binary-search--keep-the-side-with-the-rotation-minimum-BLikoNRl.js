const e=`Given distinct rotated values and inclusive boundaries with lo < hi, narrow the candidate range for the minimum by one comparison.

**Examples**

\`\`\`text
nums = [4, 5, 1, 2, 3]
lo = 0
hi = 4
Output = [0, 2]
\`\`\`

\`\`\`text
nums = [3, 4, 5, 1]
lo = 0
hi = 3
Output = [2, 3]
\`\`\``,i=[{title:"Keep the side with the rotation minimum",intuition:"The minimum begins the run after the downward break.",approach:"Use the final value to decide whether the break must occur after the midpoint.",hints:["The middle itself may be the minimum."],code:`function solve(nums, lo, hi) {
    let mid = Math.floor((lo + hi) / (2));
    if (nums[mid] > nums[hi]) {
        return [mid + 1, hi];
    }
    return [lo, mid];
}`,pythonCode:`def solve(nums, lo, hi):
    mid = (lo+hi) // 2
    if nums[mid] > nums[hi]:
        return [mid+1,hi]
    return [lo,mid]`,englishPseudocode:{javascript:`FUNCTION keep the rotation minimum
    Compare the middle value with the final value
    If the middle is bigger, discard it and everything to its left
    Otherwise keep the middle and everything to its left`,python:`FUNCTION keep the rotation minimum
    Compare the middle value with the final value
    If the middle is bigger, discard it and everything to its left
    Otherwise keep the middle and everything to its left`},walkthrough:`1. In [4,5,1,2,3], the middle 1 is below the final 3.
2. The right side climbs, so it cannot hold a smaller value than 1.
3. Keep slots [0,2].`,pythonWalkthrough:`1. In [4,5,1,2,3], the middle 1 is below the final 3.
2. The right side climbs, so it cannot hold a smaller value than 1.
3. Keep slots [0,2].`,explanation:"The midpoint survives exactly when its right side is already in order.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nums = [4, 5, 1, 2, 3]
lo = 0
hi = 4
Output = [0, 2]`}],t=[{args:[[4,5,1,2,3],0,4],want:[0,2]},{args:[[3,4,5,1],0,3],want:[2,3]}],n={descriptionMarkdown:e,solutions:i,cases:t};export{t as cases,n as default,e as descriptionMarkdown,i as solutions};
