const t=`A positive-integer window starts at a valid left index and its given sum already meets a positive target. Remove its leftmost value once. Return [new sum, still meets target].

**Examples**

\`\`\`text
nums = [2, 3, 4]
left = 0
total = 9
target = 7
Output = [7, true]
\`\`\`

\`\`\`text
nums = [2, 3]
left = 1
total = 3
target = 1
Output = [0, false]
\`\`\``,e=[{title:"Shrink a qualifying positive sum",intuition:"Once a sum reaches the target, a shorter window may still qualify. Removing one left value tests that next candidate.",approach:"Remove the leftmost value from the current total. Return its sum and the result of that check.",hints:["Can a shorter window ending at the same right edge still reach the target?"],code:`function solve(nums, left, total, target) {
    const newTotal = total - nums[left];
    return [newTotal, newTotal >= target];
}`,pythonCode:`def solve(nums, left, total, target):
    new_total = total - nums[left]
    return [new_total, new_total >= target]`,englishPseudocode:{javascript:`FUNCTION shrink a qualifying positive sum
    Remove the leftmost value from the current total
    Check whether the shortened window still reaches the target
    Return its sum and the result of that check`,python:`FUNCTION shrink a qualifying positive sum
    Remove the leftmost value from the current total
    Check whether the shortened window still reaches the target
    Return its sum and the result of that check`},walkthrough:`The window [2, 3, 4] from 0 through 2 totals 9, with target 7.
Removing the leftmost 2 leaves [3, 4] with sum 7.
It still qualifies. Return [7, true].`,pythonWalkthrough:`The window [2, 3, 4] from 0 through 2 totals 9, with target 7.
Removing the leftmost 2 leaves [3, 4] with sum 7.
It still qualifies. Return [7, true].`,explanation:"With positive values, each left removal lowers the sum. After the first failure, further shrinking cannot restore validity.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nums = [2, 3, 4]
left = 0
total = 9
target = 7
Output = [7, true]`}],n=[{args:[[2,3,4],0,9,7],want:[7,!0]},{args:[[2,3],1,3,1],want:[0,!1]}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
