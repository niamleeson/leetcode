const e="Write `solve(nums)` for a nonempty integer array. You may replace **at most one** element with any integer. Return the greatest length of a contiguous non-decreasing subarray obtainable after this choice. The length includes the replaced element, and an unchanged array is a valid choice. For example, equal neighbors may both stay in a run.\n\nThe array can contain 100,000 integers. Aim for linear total time.\n\n**Examples**\n\n```text\nnums = [5, 1, 3, 9, 3, 4, -2]\nOutput = 5\n```\n\n```text\nnums = [6, 1, 2, 2, 5]\nOutput = 5\n```\n\n```text\nnums = [-2, -2, 0, 5]\nOutput = 4\n```",n=[{title:"Try every replacement using ending and starting lengths",intuition:"The decision at each candidate index is the fixed-pivot exercise. A separate scan from that pivot would repeatedly measure the same runs. Storing all ending and starting lengths once makes the neighboring lengths available immediately.",approach:"Fill left from the beginning and right from the end. Track the longest original run during the forward pass. For each pivot, take the neighboring lengths, using zero beyond an endpoint. Add both sides when the neighbors can share a replacement, or keep the longer side when they cannot. Keep the greatest candidate and the unchanged baseline.",hints:["What two pieces of the array stay untouched if you replace nums[i]?","Which two table entries tell you exactly how far a repaired run could reach on those sides?","Any chosen subarray either contains the replacement or stays unchanged. How can you cover both possibilities?"],code:`function solve(nums) {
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
    Return the maximum.`},walkthrough:`nums = [5, 1, 3, 9, 3, 4, -2]. The forward pass gives left = [1, 1, 2, 3, 1, 2, 1], so best starts the pivot scan at 3.
The backward pass gives right = [1, 3, 2, 1, 2, 1, 1].
At index 0, copying 1 gives length 1 + right[1] = 4. At index 3, the neighboring 3s fit together. left[2] = 2 and right[4] = 2, so changing 9 to 3 gives length 5.
The lengths through indices 0 to 6 are [4, 3, 3, 5, 4, 2, 3]. Return 5 for [1, 3, 3, 3, 4].`,pythonWalkthrough:`For [5, 1, 3, 9, 3, 4, -2], the first range builds [1, 1, 2, 3, 1, 2, 1] and records best = 3. The backward range builds [1, 3, 2, 1, 2, 1, 1].
At i = 0, left_count is 0 and right_count is 3, raising best to 4. At i = 3, both counts are 2. Since nums[2] <= nums[4], length becomes 2 + 1 + 2 = 5.
The final three indices produce 4, 2, and 3. best stays 5, the length obtained by replacing the 9 with 3.`,explanation:`Every candidate either stays unchanged or passes through some edited index. The baseline covers the first case. The two tables give the exact longest attainable length through each index, so taking their maximum covers the second case.

The saved daily solution uses the same comparisons with O(1) extra space. At a drop between two maximal runs, only its two endpoints can repair that drop. Editing the last value on the left compares its predecessor with the first value on the right. Editing the first value on the right compares the last value on the left with its successor. Those are exactly the two pivot checks in the table solution. A single-sided extension contributes one extra neighbor, capped by the array length, so the daily scan only needs the two adjacent run lengths. In the first example, the adjacent runs [1, 3, 9] and [3, 4] share the drop from 9 to 3. Changing 9 works because its predecessor, 3, can precede the next 3. The daily scan counts 3 + 2 = 5, the same length that the tables give as 2 + 1 + 2 at index 3.`,timeComplexity:"O(n)",spaceComplexity:"O(n)",variables:{n:"number of values in nums; the algorithm makes three linear passes and stores two length-n tables"},example:`nums = [5, 1, 3, 9, 3, 4, -2]
Output = 5`}],t=[{args:[[5,1,3,9,3,4,-2]],want:5},{args:[[6,1,2,2,5]],want:5},{args:[[-2,-2,0,5]],want:4},{args:[[-8]],want:1},{args:[[4,3,2,1]],want:2},{args:[[1,3,4,-9]],want:4},{args:[[2,2,2,2]],want:4},{args:[[1,4,2,8,9]],want:5},{args:[[0,4,6,8,-5,2,3]],want:5},{args:[[6,2,3,1,1,2]],want:4}],a={question:"Given an unfamiliar array of 100,000 integers, sketch your own solution from a blank page. State exactly what each stored entry means, why its neighbor is ready, and what you test at one possible edit. Include an endpoint and an already ordered array in your reasoning.",answer:"One table holds the non-decreasing run ending exactly at each index and another holds the run starting there. Fill the first forward and the second backward. At a candidate edit, compare its two unchanged neighbors before joining the adjacent runs. Also allow one side, an endpoint, or zero edits. All candidate scores then take constant time each."},i={descriptionMarkdown:e,solutions:n,cases:t,designCheck:a};export{t as cases,i as default,e as descriptionMarkdown,a as designCheck,n as solutions};
