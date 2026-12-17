const e="Write `solve(nums, ending, starting, pivot)`. You may replace only `nums[pivot]` with any integer, or leave it alone. Return the longest length of an arithmetic subarray that **contains pivot**. The chosen stretch may start or finish at pivot. Pivot is a zero-based interior index with a neighbor on each side.\n\nThe two supplied arrays describe the original values. `ending[i]` is the longest arithmetic run ending at i, and `starting[i]` is the longest arithmetic run starting at i. Use them to answer for this one pivot in O(1) time.\n\n**Examples**\n\n```text\nnums = [18, 15, 12, 90, 6, 9, 12]\nending = [1, 2, 3, 2, 2, 2, 3]\nstarting = [3, 2, 2, 2, 3, 2, 1]\npivot = 3\nOutput = 5\n```\n\n```text\nnums = [2, 5, 8, 70, 11, 15, 19, 23]\nending = [1, 2, 3, 2, 2, 2, 3, 4]\nstarting = [3, 2, 2, 2, 4, 3, 2, 1]\npivot = 3\nOutput = 5\n```",t=[{title:"Repair one interior position",intuition:"Imagine holding the values on both sides of a gap. The only way to keep both immediate neighbors is to place their average between them. You can also finish a run at the changed value by extending just its left side, or start there and extend just its right side.",approach:"Take one more than the longer adjacent run as the best one-sided result. For a two-sided result, subtract the left neighbor from the right neighbor. If the gap is even, its half is the required step. Count each immediate neighbor. If the next difference outward on a side matches that step, use the entire saved run on that side. Compare the joined total with the one-sided result.",hints:["What length can you guarantee by extending the whole run immediately to the left? What about the run immediately to the right?","When both neighbors are retained, the gap between them represents two equal steps. Can an odd gap have an integer halfway value?","If the middle step is −3 but the first outward step on the right is +3, exactly how many values on the right can stay?","If the midpoint keeps the whole left run, how does its total length compare with starting a fresh stretch at the edited index and using the step on the right?"],code:`function solve(nums, ending, starting, pivot) {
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
    Return the larger of the one-sided length and the left count plus one plus the right count`},walkthrough:`1. In [18, 15, 12, 90, 6, 9, 12], only index 3 may change. The run ending at 12 on the left has length 3, and the run starting at 6 on the right also has length 3. Either side plus the pivot gives length 4.
2. To keep both 12 and 6, cover a gap of −6 in two steps of −3. Replace 90 with 9.
3. On the left, 15 to 12 uses −3, so take all three entries [18, 15, 12]. On the right, 6 to 9 uses +3, so only the immediate 6 fits the required step.
4. The joined run [18, 15, 12, 9, 6] has length 5. Compare 5 with 4 and return 5.`,explanation:"A run containing the pivot either stops there on one side or includes both neighbors. In the first case, any saved run can continue one more place because the replacement is unrestricted. In the second case, two equal steps span the neighbor gap. The midpoint determines the step, and each side can contribute its whole saved run only if that side uses it. An odd gap still allows either one-sided extension. In the second example, change 70 to 7 to start [7, 11, 15, 19, 23]. Its length is 5 even though both neighbors cannot be joined. Reading four nearby values and two saved lengths takes the same time for a short run or a long one.",timeComplexity:"O(1) with the supplied run tables",spaceComplexity:"O(1) additional space",variables:{n:"number of values in nums and in each of the two supplied tables"},pythonWalkthrough:`1. In [18, 15, 12, 90, 6, 9, 12], only index 3 may change. The run ending at 12 on the left has length 3, and the run starting at 6 on the right also has length 3. Either side plus the pivot gives length 4.
2. To keep both 12 and 6, cover a gap of −6 in two steps of −3. Replace 90 with 9.
3. On the left, 15 to 12 uses −3, so take all three entries [18, 15, 12]. On the right, 6 to 9 uses +3, so only the immediate 6 fits the required step.
4. The joined run [18, 15, 12, 9, 6] has length 5. Compare 5 with 4 and return 5.`,example:`nums = [18, 15, 12, 90, 6, 9, 12]
ending = [1, 2, 3, 2, 2, 2, 3]
starting = [3, 2, 2, 2, 3, 2, 1]
pivot = 3
Output = 5`}],n=[{args:[[18,15,12,90,6,9,12],[1,2,3,2,2,2,3],[3,2,2,2,3,2,1],3],want:5},{args:[[2,5,8,70,11,15,19,23],[1,2,3,2,2,2,3,4],[3,2,2,2,4,3,2,1],3],want:5},{args:[[-2,0,2,4,100,10,12],[1,2,3,4,2,2,2],[4,3,2,2,2,2,1],4],want:5},{args:[[-2,-2,80,-2,-2],[1,2,2,2,2],[2,2,2,2,1],2],want:5},{args:[[8,1,4],[1,2,2],[2,2,1],1],want:3},{args:[[4,2,7],[1,2,2],[2,2,1],1],want:2},{args:[[3,5,7,9,11],[1,2,3,4,5],[5,4,3,2,1],2],want:5},{args:[[2,4,6,50,10,13,16,19,22,25],[1,2,3,2,2,2,3,4,5,6],[3,2,2,2,6,5,4,3,2,1],3],want:7}],i={question:"With one interior position free, what possibilities must you compare? Derive the value that would preserve both neighbors, explain how to find how far it reaches, and describe what to do when your best answer keeps only one neighbor.",answer:"For neighbors a and b, equal integer steps require an even gap and a replacement of (a + b) / 2. Either outer run may continue only if its step matches (b − a) / 2. Independently compare the best left-only and right-only extensions. A valid midpoint can still give a shorter run than one of those choices."},o={descriptionMarkdown:e,solutions:t,cases:n,designCheck:i};export{n as cases,o as default,e as descriptionMarkdown,i as designCheck,t as solutions};
