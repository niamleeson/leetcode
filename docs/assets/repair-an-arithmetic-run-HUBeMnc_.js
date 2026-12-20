const n=`You may replace **one number anywhere** with any integer, or make no change. Return the length of the longest stretch of consecutive positions with equal steps.

Write \`solve(nums)\` in O(n) time. The array has up to 100,000 integers from −100,000 to 100,000. Return \`0\` for empty input.

**Examples**

\`\`\`text
nums = [30, 1, 4, 7, 50, 13, 16, 19, 2]
Output = 7
\`\`\`

Change 50 to 10. The run from 1 to 19 has seven values with step 3.

\`\`\`text
nums = [15, 11, 7, 3]
Output = 4
\`\`\`

The step is already −4 throughout.`,e=[{title:"Extend one run or join two",intuition:"The changed number can sit at an end of the winning run or between two neighbors. Check both possibilities.",approach:"Build the ending and starting tables. Try extending the longest run by one, capped at the array length. Then try every interior index as a midpoint. Keep the best length.",hints:["A run shorter than the array has room to grow on at least one side.","For a middle change, check each side against half the neighbor gap."],code:`function solve(nums) {
    if (nums.length <= 2) return nums.length;
    const n = nums.length;
    const ending = Array(n).fill(1);
    const starting = Array(n).fill(1);
    let longest = 1;
    for (let i = 1; i < n; i++) {
        const step = nums[i] - nums[i - 1];
        const continues = i >= 2 && nums[i - 1] - nums[i - 2] === step;
        ending[i] = continues ? ending[i - 1] + 1 : 2;
        longest = Math.max(longest, ending[i]);
    }
    for (let i = n - 2; i >= 0; i--) {
        const step = nums[i + 1] - nums[i];
        const continues = i + 2 < n && nums[i + 2] - nums[i + 1] === step;
        starting[i] = continues ? starting[i + 1] + 1 : 2;
    }

    let best = Math.min(n, longest + 1);
    for (let pivot = 1; pivot + 1 < n; pivot++) {
        const gap = nums[pivot + 1] - nums[pivot - 1];
        if (gap % 2 !== 0) continue;
        const step = gap / 2;
        let left = 1;
        if (pivot >= 2 && nums[pivot - 1] - nums[pivot - 2] === step) {
            left = ending[pivot - 1];
        }
        let right = 1;
        if (pivot + 2 < nums.length && nums[pivot + 2] - nums[pivot + 1] === step) {
            right = starting[pivot + 1];
        }
        best = Math.max(best, left + 1 + right);
    }
    return best;
}`,pythonCode:`def solve(nums):
    if len(nums) <= 2:
        return len(nums)
    n = len(nums)
    ending = [1] * n
    starting = [1] * n
    longest = 1
    for i in range(1, n):
        step = nums[i] - nums[i - 1]
        continues = i >= 2 and nums[i - 1] - nums[i - 2] == step
        ending[i] = ending[i - 1] + 1 if continues else 2
        longest = max(longest, ending[i])
    for i in range(n - 2, -1, -1):
        step = nums[i + 1] - nums[i]
        continues = i + 2 < n and nums[i + 2] - nums[i + 1] == step
        starting[i] = starting[i + 1] + 1 if continues else 2

    best = min(n, longest + 1)
    for pivot in range(1, n - 1):
        gap = nums[pivot + 1] - nums[pivot - 1]
        if gap % 2:
            continue
        step = gap // 2
        left = 1
        if pivot >= 2 and nums[pivot - 1] - nums[pivot - 2] == step:
            left = ending[pivot - 1]
        right = 1
        if pivot + 2 < len(nums) and nums[pivot + 2] - nums[pivot + 1] == step:
            right = starting[pivot + 1]
        best = max(best, left + 1 + right)
    return best`,englishPseudocode:{javascript:`FUNCTION find the best length after at most one change
    For zero, one, or two values, return their count
    Fill the ending and starting length tables with ones
    Scan forward, extending the previous length when the last two steps agree
        Otherwise record the final pair as length two
        Remember the largest ending length seen
    Scan backward, extending the next length when the next two steps agree
        Otherwise record the first pair as length two
    Set the best length to the largest ending length plus one, capped at the array size
    For each interior pivot
        If its two neighbors have an odd gap, skip this two-sided join
        Set the required step to half the gap
        Count the left neighbor, taking its full ending length if the preceding step agrees
        Count the right neighbor, taking its full starting length if the following step agrees
        Keep the larger of the best length and the two counts plus one
    Return the best length`,python:`FUNCTION find the best length after at most one change
    For zero, one, or two values, return their count
    Fill the ending and starting length tables with ones
    Scan forward, extending the previous length when the last two steps agree
        Otherwise record the final pair as length two
        Remember the largest ending length seen
    Scan backward, extending the next length when the next two steps agree
        Otherwise record the first pair as length two
    Set the best length to the largest ending length plus one, capped at the array size
    For each interior pivot
        If its two neighbors have an odd gap, skip this two-sided join
        Set the required step to half the gap
        Count the left neighbor, taking its full ending length if the preceding step agrees
        Count the right neighbor, taking its full starting length if the following step agrees
        Keep the larger of the best length and the two counts plus one
    Return the best length`},walkthrough:`1. [1, 4, 7] and [13, 16, 19] each have length 3. Extending one gives 4.
2. At index 4 the neighbors are 7 and 13. Their midpoint is 10, so the step is 3.
3. Both runs match. Replace 50 with 10 for 3 + 1 + 3 = 7. No other change gives more.`,explanation:"If the changed value sits at an end, removing it leaves an original run. This limits the new length to the longest original run plus one. A change in the middle must split the neighbor gap equally. Testing every integer midpoint covers those cases in one more scan.",timeComplexity:"O(n)",spaceComplexity:"O(n) auxiliary space",variables:{n:"number of values in nums"},pythonWalkthrough:`1. [1, 4, 7] and [13, 16, 19] each have length 3. Extending one gives 4.
2. At index 4 the neighbors are 7 and 13. Their midpoint is 10, so the step is 3.
3. Both runs match. Replace 50 with 10 for 3 + 1 + 3 = 7. No other change gives more.`,example:`nums = [30, 1, 4, 7, 50, 13, 16, 19, 2]
Output = 7`}],t=[{args:[[30,1,4,7,50,13,16,19,2]],want:7},{args:[[15,11,7,3]],want:4},{args:[[12,12,12,60]],want:4},{args:[[]],want:0},{args:[[10]],want:1},{args:[[14,2]],want:2},{args:[[15,7,10,13]],want:4},{args:[[2,4,9,11]],want:3},{args:[[9,5,-100,-3,-7]],want:5},{args:[[6,6,1,6,6]],want:5},{args:[[2,4,6,50,10,13,16,19,22,25]],want:7}],i={question:"How far can one change extend an end of a run?",answer:"By one position. If the run fills the array, keep its current length."},s={descriptionMarkdown:n,solutions:e,cases:t,designCheck:i};export{t as cases,s as default,n as descriptionMarkdown,i as designCheck,e as solutions};
