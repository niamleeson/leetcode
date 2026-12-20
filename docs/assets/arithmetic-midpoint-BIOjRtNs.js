const e=`Only \`nums[pivot]\` may change. Keep it or replace it with any integer. Return the **length of the longest arithmetic run that includes this index**. The run can start or end here.

Write \`solve(nums, ending, starting, pivot)\` in O(1) time using the previous tables. The zero-based index \`pivot\` has two neighbors.

**Examples**

\`\`\`text
nums = [2, 4, 9, 8, 10]
ending = [1, 2, 2, 2, 2]
starting = [2, 2, 2, 2, 1]
pivot = 2
Output = 5
\`\`\`

Change 9 to 6. All four steps are now +2.

\`\`\`text
nums = [2, 5, 8, 70, 11, 15, 19, 23]
ending = [1, 2, 3, 2, 2, 2, 3, 4]
starting = [3, 2, 2, 2, 4, 3, 2, 1]
pivot = 3
Output = 5
\`\`\`

The midpoint of 8 and 11 is 9.5. Change 70 to 7 to get \`[7, 11, 15, 19, 23]\`.`,t=[{title:"Try the midpoint and each side",intuition:"If the run uses both neighbors, they determine the new value. If it uses only one side, you can continue that side’s step.",approach:"First add 1 to the longer side. If the gap between the neighbors is even, also try joining them. Half the gap is the step. Check how far that step reaches on each side.",hints:["An odd gap has no integer midpoint.","If a side has the wrong step, its nearest neighbor still fits."],code:`function solve(nums, ending, starting, pivot) {
    const oneSide = 1 + Math.max(ending[pivot - 1], starting[pivot + 1]);
    const gap = nums[pivot + 1] - nums[pivot - 1];
    if (gap % 2 !== 0) return oneSide;
    const step = gap / 2;
    let left = 1;
    if (pivot >= 2 && nums[pivot - 1] - nums[pivot - 2] === step) {
        left = ending[pivot - 1];
    }
    let right = 1;
    if (pivot + 2 < nums.length && nums[pivot + 2] - nums[pivot + 1] === step) {
        right = starting[pivot + 1];
    }
    return Math.max(oneSide, left + 1 + right);
}`,pythonCode:`def solve(nums, ending, starting, pivot):
    one_side = 1 + max(ending[pivot - 1], starting[pivot + 1])
    gap = nums[pivot + 1] - nums[pivot - 1]
    if gap % 2:
        return one_side
    step = gap // 2
    left = 1
    if pivot >= 2 and nums[pivot - 1] - nums[pivot - 2] == step:
        left = ending[pivot - 1]
    right = 1
    if pivot + 2 < len(nums) and nums[pivot + 2] - nums[pivot + 1] == step:
        right = starting[pivot + 1]
    return max(one_side, left + 1 + right)`,englishPseudocode:{javascript:`FUNCTION find the best arithmetic run containing one editable index
    Add one to the longer of the ending length just left and the starting length just right
    Keep this one-sided candidate
    Find the gap between the two neighbors
    If the gap is odd, return the one-sided candidate
    Set the required step to half the gap
    Count one neighbor on the left and one on the right
    If the preceding difference matches the required step, count the entire left run
    If the following difference matches the required step, count the entire right run
    Return the larger of the one-sided length and the left count plus one plus the right count`,python:`FUNCTION find the best arithmetic run containing one editable index
    Add one to the longer of the ending length just left and the starting length just right
    Keep this one-sided candidate
    Find the gap between the two neighbors
    If the gap is odd, return the one-sided candidate
    Set the required step to half the gap
    Count one neighbor on the left and one on the right
    If the preceding difference matches the required step, count the entire left run
    If the following difference matches the required step, count the entire right run
    Return the larger of the one-sided length and the left count plus one plus the right count`},walkthrough:`1. At index 2, each side has length 2. Extending one side gives 3.
2. The neighbors are 4 and 8. Their midpoint is 6 and the required step is 2.
3. Both [2, 4] and [8, 10] have step 2. Return 2 + 1 + 2 = 5.`,explanation:"For a join, each side contributes at least its nearest neighbor. Use the whole stored run only when its step agrees. For example, in [2, 4, 6, 8, 11] the step changes after 8, so the right side contributes just the 8.",timeComplexity:"O(1) with the supplied run tables",spaceComplexity:"O(1) additional space",variables:{n:"number of values in nums and in each of the two supplied tables"},pythonWalkthrough:`1. At index 2, each side has length 2. Extending one side gives 3.
2. The neighbors are 4 and 8. Their midpoint is 6 and the required step is 2.
3. Both [2, 4] and [8, 10] have step 2. Return 2 + 1 + 2 = 5.`,example:`nums = [2, 4, 9, 8, 10]
ending = [1, 2, 2, 2, 2]
starting = [2, 2, 2, 2, 1]
pivot = 2
Output = 5`}],n=[{args:[[2,4,9,8,10],[1,2,2,2,2],[2,2,2,2,1],2],want:5},{args:[[2,5,8,70,11,15,19,23],[1,2,3,2,2,2,3,4],[3,2,2,2,4,3,2,1],3],want:5},{args:[[18,15,12,90,6,9,12],[1,2,3,2,2,2,3],[3,2,2,2,3,2,1],3],want:5},{args:[[-2,0,2,4,100,10,12],[1,2,3,4,2,2,2],[4,3,2,2,2,2,1],4],want:5},{args:[[-2,-2,80,-2,-2],[1,2,2,2,2],[2,2,2,2,1],2],want:5},{args:[[8,1,4],[1,2,2],[2,2,1],1],want:3},{args:[[4,2,7],[1,2,2],[2,2,1],1],want:2},{args:[[3,5,7,9,11],[1,2,3,4,5],[5,4,3,2,1],2],want:5},{args:[[2,4,6,50,10,13,16,19,22,25],[1,2,3,2,2,2,3,4,5,6],[3,2,2,2,6,5,4,3,2,1],3],want:7}],i={question:"What value makes [4, ?, 8] arithmetic?",answer:"6. The gap is 4, so each of the two steps must be 2."},s={descriptionMarkdown:e,solutions:t,cases:n,designCheck:i};export{n as cases,s as default,e as descriptionMarkdown,i as designCheck,t as solutions};
