const e="Write `solve(nums)` to return the largest length of a contiguous arithmetic subarray you can obtain by replacing at most one value in nums with any integer. You choose both the changed index and the stretch to keep. A subarray keeps every position between its endpoints. Arithmetic means that each consecutive difference has the same value.\n\nHandle up to 100,000 input values, each between −100,000 and 100,000. Return 0 for an empty array. Aim for O(n) time.\n\n**Examples**\n\n```text\nnums = [30, 1, 4, 7, 50, 13, 16, 19, 2]\nOutput = 7\n```\n\n```text\nnums = [12, 12, 12, 60]\nOutput = 4\n```\n\n```text\nnums = [15, 11, 7, 3]\nOutput = 4\n```",n=[{title:"Find the best arithmetic repair",intuition:"The fixed-pivot exercise priced one change using nearby table entries. The same entries can answer for every pivot. Endpoint changes are simpler still. The longest unchanged run can usually gain one position just by continuing its step.",approach:"Fill the ending and starting length tables. Use the longest unchanged run plus one, capped at n, as the best result attainable by extending one end. Check each interior index as a possible two-sided join. If its neighbor gap is even, count how many values on each side agree with half that gap. Add those counts and the pivot, and keep the maximum.",hints:["If an array of length n already has a run of length n, what is the best answer with at most one change? If a run is shorter, where can you attach one more element?","After the two tables are ready, which entries describe the unchanged runs immediately outside a candidate pivot?","When both sides are kept, what value forces the left step to equal the right step? When can you keep just the nearest value on one side?"],code:`function solve(nums) {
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
    Return the best length`},walkthrough:`1. For [30, 1, 4, 7, 50, 13, 16, 19, 2], the ending lengths are [1, 2, 2, 3, 2, 2, 2, 3, 2]. The starting lengths are [2, 3, 2, 2, 2, 3, 2, 2, 1]. The longest unchanged run has 3 values, so an endpoint extension can reach 4.
2. At index 4, the neighbors of 50 are 7 and 13. Half their gap is 3. Changing 50 to 10 would keep both neighbors.
3. The step from 4 to 7 matches 3. Look up ending[3] = 3 to keep [1, 4, 7]. The step from 13 to 16 also matches. Look up starting[5] = 3 to keep [13, 16, 19].
4. These six unchanged values plus the edited one give 7. At the other interior indices the midpoint joins only the immediate neighbors. Return 7 for [1, 4, 7, 10, 13, 16, 19].`,explanation:`Let L be the longest unchanged arithmetic run. Any answer with the edit at an endpoint consists of an unchanged run plus one value, so its length is at most L + 1. If L is shorter than the whole array, at least one end of that longest run has a neighboring position. Change that position to continue the run and attain L + 1. If L equals n, keep the original array.

When the edit is strictly inside the chosen stretch, the two immediate neighbors belong to it. Their integer midpoint is the only possible replacement. Each matching outward step admits the full saved run on that side. An outward mismatch still allows the immediate neighbor to belong. These cases cover every edited position and every way it can fit the chosen stretch. Recounting both runs separately for each pivot can take O(n²) time on a long progression. Reusing the tables gives O(1) work per pivot.`,timeComplexity:"O(n)",spaceComplexity:"O(n) auxiliary space",variables:{n:"number of values in nums"},pythonWalkthrough:`1. For [30, 1, 4, 7, 50, 13, 16, 19, 2], the ending lengths are [1, 2, 2, 3, 2, 2, 2, 3, 2]. The starting lengths are [2, 3, 2, 2, 2, 3, 2, 2, 1]. The longest unchanged run has 3 values, so an endpoint extension can reach 4.
2. At index 4, the neighbors of 50 are 7 and 13. Half their gap is 3. Changing 50 to 10 would keep both neighbors.
3. The step from 4 to 7 matches 3. Look up ending[3] = 3 to keep [1, 4, 7]. The step from 13 to 16 also matches. Look up starting[5] = 3 to keep [13, 16, 19].
4. These six unchanged values plus the edited one give 7. At the other interior indices the midpoint joins only the immediate neighbors. Return 7 for [1, 4, 7, 10, 13, 16, 19].`,example:`nums = [30, 1, 4, 7, 50, 13, 16, 19, 2]
Output = 7`}],t=[{args:[[30,1,4,7,50,13,16,19,2]],want:7},{args:[[12,12,12,60]],want:4},{args:[[15,11,7,3]],want:4},{args:[[]],want:0},{args:[[10]],want:1},{args:[[14,2]],want:2},{args:[[15,7,10,13]],want:4},{args:[[2,4,9,11]],want:3},{args:[[9,5,-100,-3,-7]],want:5},{args:[[6,6,1,6,6]],want:5},{args:[[2,4,6,50,10,13,16,19,22,25]],want:7}],i={question:"Sketch an O(n) solution before viewing the code. What information must be available on each side of an edit? Which comparisons decide how far to join? Explain how your algorithm can win with an edit at the end of a run, and how it handles zero changes.",answer:"Build ending and starting arithmetic lengths by comparing adjacent differences. The longest unchanged run can gain one position at an end, up to the array length. For each interior candidate, test whether its two unchanged neighbors have an integer midpoint. Extend each side independently if its step agrees, then compare that bridge against the best endpoint extension. An unchanged full-array run already attains the cap."},s={descriptionMarkdown:e,solutions:n,cases:t,designCheck:i};export{t as cases,s as default,e as descriptionMarkdown,i as designCheck,n as solutions};
