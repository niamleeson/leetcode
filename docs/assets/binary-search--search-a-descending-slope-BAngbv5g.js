const e=`Return the index of a target in a strictly descending array, or -1 if absent.

**Examples**

\`\`\`text
nums = [9, 7, 4, 1]
target = 4
Output = 2
\`\`\`

\`\`\`text
nums = [3, 2]
target = 1
Output = -1
\`\`\``,n=[{title:"Search a descending slope",intuition:"Every position left of the midpoint has a larger value.",approach:"Flip the usual ascending comparisons while keeping the same midpoint loop.",hints:["Which side holds larger numbers on a downhill slope?"],code:`function solve(nums, target) {
    let lo = 0;
    let hi = nums.length - 1;
    while (lo <= hi) {
        let mid = Math.floor((lo + hi) / (2));
        if (nums[mid] === target) {
            return mid;
        }
        if (nums[mid] < target) {
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return -1;
}`,pythonCode:`def solve(nums, target):
    lo = 0
    hi = len(nums)-1
    while lo <= hi:
        mid = (lo+hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            hi = mid-1
        else:
            lo = mid+1
    return -1`,englishPseudocode:{javascript:`FUNCTION search a falling sequence
    As long as candidates remain, inspect the middle
    If equal, return its position
    If too small, look left for larger values
    Otherwise look right for smaller values
    Return missing if the interval empties`,python:`FUNCTION search a falling sequence
    As long as candidates remain, inspect the middle
    If equal, return its position
    If too small, look left for larger values
    Otherwise look right for smaller values
    Return missing if the interval empties`},walkthrough:`1. In [9,7,4,1], target 4 exceeds neither 9 nor 7.
2. Midpoint 1 holds 7, so keep the right half.
3. Slot 2 holds 4. Return 2.`,pythonWalkthrough:`1. In [9,7,4,1], target 4 exceeds neither 9 nor 7.
2. Midpoint 1 holds 7, so keep the right half.
3. Slot 2 holds 4. Return 2.`,explanation:"Mountain arrays split into an ascending section and a descending one. Check the ascending section first when the smallest matching index is required.",timeComplexity:"O(log(N + 1))",spaceComplexity:"O(1)",variables:{N:"Number of input elements."},example:`nums = [9, 7, 4, 1]
target = 4
Output = 2`}],t=[{args:[[9,7,4,1],4],want:2},{args:[[3,2],1],want:-1}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
