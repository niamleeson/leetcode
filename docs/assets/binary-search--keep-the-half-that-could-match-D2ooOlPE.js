const t=`For a sorted array and inclusive endpoints, examine one midpoint. Return its index twice on a match, or the new endpoints after ruling out that midpoint. The candidate interval starts nonempty.

**Examples**

\`\`\`text
nums = [2, 5, 8, 11]
lo = 0
hi = 3
target = 8
Output = [2, 3]
\`\`\`

\`\`\`text
nums = [4]
lo = 0
hi = 0
target = 2
Output = [0, -1]
\`\`\`

\`\`\`text
nums = [4]
lo = 0
hi = 0
target = 4
Output = [0, 0]
\`\`\``,e=[{title:"Keep the half that could match",intuition:"Sorted order lets a single comparison eliminate a whole side.",approach:"Compare the middle value and move the appropriate endpoint past it.",hints:["Can any earlier value exceed the midpoint value?"],code:`function solve(nums, lo, hi, target) {
    let mid = lo + (Math.floor((hi - lo) / (2)));
    if (nums[mid] < target) {
        return [mid + 1, hi];
    }
    if (nums[mid] > target) {
        return [lo, mid - 1];
    }
    return [mid, mid];
}`,pythonCode:`def solve(nums, lo, hi, target):
    mid = lo + (hi - lo) // 2
    if nums[mid] < target:
        return [mid + 1, hi]
    if nums[mid] > target:
        return [lo, mid - 1]
    return [mid, mid]`,englishPseudocode:{javascript:`FUNCTION narrow one search
    Inspect the middle candidate
    If it is too small, keep everything after it
    If it is too large, keep everything before it
    Otherwise return the matching slot twice`,python:`FUNCTION narrow one search
    Inspect the middle candidate
    If it is too small, keep everything after it
    If it is too large, keep everything before it
    Otherwise return the matching slot twice`},walkthrough:`1. In [2,5,8,11], slots 0 through 3 have midpoint 1.
2. The middle value 5 is below target 8.
3. Discard slots 0 and 1. Return [2,3].`,pythonWalkthrough:`1. In [2,5,8,11], slots 0 through 3 have midpoint 1.
2. The middle value 5 is below target 8.
3. Discard slots 0 and 1. Return [2,3].`,explanation:"An empty interval can end with the lower endpoint greater than the upper one. This signals that the target is absent.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nums = [2, 5, 8, 11]
lo = 0
hi = 3
target = 8
Output = [2, 3]`}],n=[{args:[[2,5,8,11],0,3,8],want:[2,3]},{args:[[4],0,0,2],want:[0,-1]},{args:[[4],0,0,4],want:[0,0]}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
