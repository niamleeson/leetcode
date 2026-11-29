const e=`A strictly increasing array was rotated. Given inclusive lo and hi in that array, return "left" if the interval from lo through the midpoint is sorted, else "right".

**Examples**

\`\`\`text
nums = [5, 6, 1, 2, 3]
lo = 0
hi = 4
Output = "right"
\`\`\`

\`\`\`text
nums = [3, 4, 5, 1, 2]
lo = 0
hi = 4
Output = "left"
\`\`\``,t=[{title:"Identify the ordered half",intuition:"Distinct values make crossing the rotation visible at the endpoints.",approach:"Compare the first value with the middle to determine whether the left half crossed the rotation.",hints:["Which comparison would be impossible on an increasing segment?"],code:`function solve(nums, lo, hi) {
    let mid = Math.floor((lo + hi) / (2));
    if (nums[lo] <= nums[mid]) {
        return "left";
    }
    return "right";
}`,pythonCode:`def solve(nums, lo, hi):
    mid = (lo+hi) // 2
    if nums[lo] <= nums[mid]:
        return "left"
    return "right"`,englishPseudocode:{javascript:`FUNCTION identify a sorted side
    Read the first and middle values
    If the first is at most the middle, return left
    Otherwise return right`,python:`FUNCTION identify a sorted side
    Read the first and middle values
    If the first is at most the middle, return left
    Otherwise return right`},walkthrough:`1. In [5,6,1,2,3], the middle value is 1.
2. The first value 5 exceeds 1, so the turn lies in the left half.
3. Return right.`,pythonWalkthrough:`1. In [5,6,1,2,3], the middle value is 1.
2. The first value 5 exceeds 1, so the turn lies in the left half.
3. Return right.`,explanation:"A rotated increasing range has at most one downward break. The side without that break is sorted.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nums = [5, 6, 1, 2, 3]
lo = 0
hi = 4
Output = "right"`}],n=[{args:[[5,6,1,2,3],0,4],want:"right"},{args:[[3,4,5,1,2],0,4],want:"left"}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
