const t=`Given strictly increasing integers, a width k, a target, and a start i with both width-k windows starting at i and i+1 valid, return the preferred start. Use the left window on equal distances.

**Examples**

\`\`\`text
nums = [1, 3, 6, 8]
k = 2
target = 6
i = 0
Output = 1
\`\`\`

\`\`\`text
nums = [1, 4, 7]
k = 2
target = 4
i = 0
Output = 0
\`\`\`

\`\`\`text
nums = [2, 3, 4]
k = 2
target = 6
i = 0
Output = 1
\`\`\``,e=[{title:"Choose between neighboring closest windows",intuition:"The windows share every entry except the far-left and far-right candidate. The signed gaps also choose the nearer side when the target is outside both endpoints.",approach:"Compare the old left endpoint with the incoming right endpoint around the target. On a tie or a closer left endpoint, return the earlier start.",hints:["Which two positions are different between the windows?"],code:`function solve(nums, k, target, i) {
    const leftGap = target - nums[i];
    const rightGap = nums[i + k] - target;
    if (leftGap > rightGap) {
        return i + 1;
    }
    return i;
}`,pythonCode:`def solve(nums, k, target, i):
    left_gap = target - nums[i]
    right_gap = nums[i + k] - target
    if left_gap > right_gap:
        return i + 1
    return i`,englishPseudocode:{javascript:`FUNCTION choose between neighboring closest windows
    Compare the old left endpoint with the incoming right endpoint around the target
    If the incoming endpoint is closer on the right, return the later start
    On a tie or a closer left endpoint, return the earlier start`,python:`FUNCTION choose between neighboring closest windows
    Compare the old left endpoint with the incoming right endpoint around the target
    If the incoming endpoint is closer on the right, return the later start
    On a tie or a closer left endpoint, return the earlier start`},walkthrough:`With [1, 3, 6, 8], width 2, target 6, compare starts 0 and 1.
They share 3. Dropping 1 loses a value 5 below target; adding 6 gains a value exactly at target.
Choose [3, 6], whose start is 1. Return 1.`,pythonWalkthrough:`With [1, 3, 6, 8], width 2, target 6, compare starts 0 and 1.
They share 3. Dropping 1 loses a value 5 below target; adding 6 gains a value exactly at target.
Choose [3, 6], whose start is 1. Return 1.`,explanation:"In a sorted array the left gap decreases and the right gap increases as the start moves right. The preference for shifting right changes direction at most once.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nums = [1, 3, 6, 8]
k = 2
target = 6
i = 0
Output = 1`}],n=[{args:[[1,3,6,8],2,6,0],want:1},{args:[[1,4,7],2,4,0],want:0},{args:[[2,3,4],2,6,0],want:1}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
