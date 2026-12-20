const n=`You may replace **one value anywhere** with any integer, or make no change. Return the length of the longest non-decreasing run. You cannot skip values.

Write \`solve(nums)\` in O(n) time for 1 to 100,000 integers.

**Examples**

\`\`\`text
nums = [5, 1, 3, 9, 3, 4, -2]
Output = 5
\`\`\`

Change 9 to 3. The run \`[1, 3, 3, 3, 4]\` has length 5.

\`\`\`text
nums = [-2, -2, 0, 5]
Output = 4
\`\`\`

All four values already fit.`,e=[{title:"Try each index once",intuition:"You already know how to test one index. Repeating that check for every index lets you choose the best one.",approach:"Build both tables and record the best unchanged run. At each index, try joining both sides or extending just one. Keep the largest length.",hints:["How long is the best run before any change?","At the first and last index, treat the missing side as length 0."],code:`function solve(nums) {
    const n = nums.length;
    const left = Array(n).fill(1);
    const right = Array(n).fill(1);
    let best = 1;

    for (let i = 1; i < n; i++) {
        if (nums[i - 1] <= nums[i]) {
            left[i] = left[i - 1] + 1;
        }
        best = Math.max(best, left[i]);
    }
    for (let i = n - 2; i >= 0; i--) {
        if (nums[i] <= nums[i + 1]) {
            right[i] = right[i + 1] + 1;
        }
    }

    for (let i = 0; i < n; i++) {
        const leftCount = i > 0 ? left[i - 1] : 0;
        const rightCount = i + 1 < n ? right[i + 1] : 0;
        let length = 1 + Math.max(leftCount, rightCount);
        if (leftCount > 0 && rightCount > 0 && nums[i - 1] <= nums[i + 1]) {
            length = leftCount + 1 + rightCount;
        }
        best = Math.max(best, length);
    }
    return best;
}`,pythonCode:`def solve(nums):
    n = len(nums)
    left = [1] * n
    right = [1] * n
    best = 1

    for i in range(1, n):
        if nums[i - 1] <= nums[i]:
            left[i] = left[i - 1] + 1
        best = max(best, left[i])
    for i in range(n - 2, -1, -1):
        if nums[i] <= nums[i + 1]:
            right[i] = right[i + 1] + 1

    for i in range(n):
        left_count = left[i - 1] if i > 0 else 0
        right_count = right[i + 1] if i + 1 < n else 0
        length = 1 + max(left_count, right_count)
        if left_count and right_count and nums[i - 1] <= nums[i + 1]:
            length = left_count + 1 + right_count
        best = max(best, length)
    return best`,englishPseudocode:{javascript:`FUNCTION find the best run after at most one edit
    Fill both length tables with 1 and set best to 1.
    Scan forward, extending ending lengths across ordered pairs and updating best.
    Scan backward, extending starting lengths across ordered pairs.
    For each possible replacement index:
        Look up the left and right run lengths, counting a missing side as zero.
        Count the pivot and the longer side.
        If the neighboring values permit joining both sides, count both and the pivot.
        Update best with this length.
    Return best.`,python:`FUNCTION find the best run after at most one edit
    Make two lists of ones and start the unchanged baseline at 1.
    Fill left in increasing index order and keep its largest value.
    Fill right in decreasing index order.
    For each index from zero to the end:
        Read the ending length before it and the starting length after it.
        With an absent neighbor, use a side length of zero.
        Compare the neighboring values to choose either both sides or the longer one.
        Add the position itself and update the maximum.
    Return the maximum.`},walkthrough:`1. In [5, 1, 3, 9, 3, 4, −2], the longest unchanged run is [1, 3, 9], length 3.
2. Try index 3. Its neighbors are both 3, so you can join [1, 3] and [3, 4].
3. Changing 9 to 3 gives 2 + 1 + 2 = 5. No other index does better. Return 5.`,pythonWalkthrough:`1. In [5, 1, 3, 9, 3, 4, −2], the longest unchanged run is [1, 3, 9], length 3.
2. Try index 3. Its neighbors are both 3, so you can join [1, 3] and [3, 4].
3. Changing 9 to 3 gives 2 + 1 + 2 = 5. No other index does better. Return 5.`,explanation:"Any run that improves on the original must include the changed index. Testing every index covers every possible improvement. The tables make each check constant time, so three scans take O(n) time.",timeComplexity:"O(n)",spaceComplexity:"O(n)",variables:{n:"number of values in nums"},example:`nums = [5, 1, 3, 9, 3, 4, -2]
Output = 5`}],t=[{args:[[5,1,3,9,3,4,-2]],want:5},{args:[[-2,-2,0,5]],want:4},{args:[[6,1,2,2,5]],want:5},{args:[[-8]],want:1},{args:[[4,3,2,1]],want:2},{args:[[1,3,4,-9]],want:4},{args:[[2,2,2,2]],want:4},{args:[[1,4,2,8,9]],want:5},{args:[[0,4,6,8,-5,2,3]],want:5},{args:[[6,2,3,1,1,2]],want:4}],i={question:"What can you reuse when you try a different index?",answer:"The same two tables. Only the lengths just outside the chosen index matter."},s={descriptionMarkdown:n,solutions:e,cases:t,designCheck:i};export{t as cases,s as default,n as descriptionMarkdown,i as designCheck,e as solutions};
