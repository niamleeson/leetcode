const a=3738,e="2026-12-16",n={kind:"different-approach",summary:"The catalog tries every replacement index using prefix and suffix lengths. The daily solutions scan consecutive runs and check the drop between each pair.",details:["The catalog stores the length of the non-decreasing run ending at each index and the length starting there. Looking up the two neighbors shows how far a replacement can reach.","The daily scan records the previous run’s length and finds the current run’s end. Both methods take O(n) time. The catalog uses O(n) extra space for the tables, and the daily scan uses O(1)."]},t=[{title:"Join adjacent non-decreasing runs",code:`var longestSubarray = function(nums) {
    const n = nums.length;
    let best = 1;
    let previousLength = 0;
    let start = 0;

    while (start < n) {
        let end = start;
        while (end + 1 < n && nums[end] <= nums[end + 1]) {
            end++;
        }

        const length = end - start + 1;
        best = Math.max(best, Math.min(n, length + 1));

        if (previousLength > 1 && length > 1) {
            const canChangeLastOnLeft = nums[start - 2] <= nums[start];
            const canChangeFirstOnRight = nums[start - 1] <= nums[start + 1];
            if (canChangeLastOnLeft || canChangeFirstOnRight) {
                best = Math.max(best, previousLength + length);
            }
        }

        previousLength = length;
        start = end + 1;
    }

    return best;
};`,pythonCode:`class Solution:
    def longestSubarray(self, nums: list[int]) -> int:
        n = len(nums)
        best = 1
        previous_length = 0
        start = 0

        while start < n:
            end = start
            while end + 1 < n and nums[end] <= nums[end + 1]:
                end += 1

            length = end - start + 1
            best = max(best, min(n, length + 1))

            if previous_length > 1 and length > 1:
                can_change_last_on_left = nums[start - 2] <= nums[start]
                can_change_first_on_right = nums[start - 1] <= nums[start + 1]
                if can_change_last_on_left or can_change_first_on_right:
                    best = max(best, previous_length + length)

            previous_length = length
            start = end + 1

        return best`,intuition:"Read until the next value gets smaller. Everything read since the last drop forms one non-decreasing run. In [1, 2, 9, 2, 3, 4], the only drop is 9 to 2. Replacing 9 with 2 works because 2 can sit between its two neighbors, which are both 2.",approach:"Consider each maximal run of equal or increasing values. If the run leaves any element outside it, one adjacent element can copy the nearest endpoint and extend the run by one. For two neighboring runs of length at least two, also check whether changing the last value on the left or the first value on the right can join both entire runs. When either run has length one, extending the longer run by one already includes both. Keep the greatest length across the scan.",hints:["Where does a non-decreasing run end? Equal neighbors can stay in the same run.","Across a drop, which two elements could you change to put the pair in order? Compare the two neighbors of each possible replacement.","If neither change can join both runs, how far can you still extend either run by copying its endpoint?"],englishPseudocode:{javascript:`FUNCTION find the longest run after at most one replacement
    Start with a best length of one and no previous run
    WHILE there are values left to scan
        Start a run at the next value
        Extend it while the next value is at least as large as the current value
        Consider this run plus one neighbor, capped at the array length
        IF the previous run and this run each contain at least two values
            Can the left run's second-to-last value precede the right run's first value?
            Can the left run's last value precede the right run's second value?
            IF either comparison is less than or equal
                Consider the full length of both runs together
        Keep the largest length seen
        Remember this run's length and move past its end
    RETURN the largest length`,python:`CLASS Solution
    FUNCTION find the longest run after at most one replacement
        Start with a best length of one and no previous run
        WHILE there are values left to scan
            Start a run at the next value
            Extend it while the next value is at least as large as the current value
            Consider this run plus one neighbor, capped at the array length
            IF the previous run and this run each contain at least two values
                Can the left run's second-to-last value precede the right run's first value?
                Can the left run's last value precede the right run's second value?
                IF either comparison is less than or equal
                    Consider the full length of both runs together
            Keep the largest length seen
            Remember this run's length and move past its end
        RETURN the largest length`},explanation:"To fix a drop, the edit must touch one of its two endpoints. Suppose the drop is b > c, with a immediately before b and d immediately after c. If a ≤ c, replace b with c. If b ≤ d, replace c with b. Either edit joins both runs. If both tests fail, an edit can take just one extra element across that boundary. One edit cannot fix two separate drops. Disjoint drops have no common endpoint. When two drops share a middle element, its left neighbor is larger than its right neighbor, so no replacement can fit between them. These cases cover every contiguous answer.",timeComplexity:"O(n)",spaceComplexity:"O(1) auxiliary space",variables:{n:"number of elements in nums"},timeComplexityBreakdown:{variables:"n is the length of nums.",phases:[{label:"Find the end of each consecutive run",cost:"O(n) across all runs"},{label:"Evaluate at most two boundary comparisons per pair of runs",cost:"O(n) across all boundaries"}],simplifications:["After finding a run, the next scan begins just beyond its end. Each neighboring pair is examined once while finding the runs, and there are at most n − 1 run boundaries. The total work is O(n)."],note:"Only indices, lengths, and two comparisons are stored. The algorithm reads nums in place and returns a length."},example:"nums = [1, 2, 9, 2, 3, 4, 0, 1] → 6. Changing 9 to 2 makes the first six values non-decreasing.",notes:["The input has 1 through 100,000 integers, each from −1,000,000,000 through 1,000,000,000. A run may include equal or negative values.","If the entire array already forms one run, use zero replacements. Capping the one-run candidate at n also handles a single element."],walkthrough:`1. Start with best = 1 and previousLength = 0. The first run is [1, 2, 9] at indices 0 through 2. It ends at the drop from 9 to 2. Its length is 3, so taking one neighboring value gives best = 4.
2. Start the second run at index 3. It covers [2, 3, 4] through index 5. Both runs have length 3, so check the two values around the 9 at index 2. They are 2 and 2. Changing 9 to 2 gives [1, 2, 2, 2, 3, 4], and best becomes 6.
3. The last run is [0, 1] at indices 6 and 7. To change the 4 on its left, we would have to fit a value between 3 and 0. To change the 0 on its right, we would have to fit a value between 4 and 1. Neither is possible. Extending [0, 1] by one gives only 3.
4. The scan has reached the end. Return 6.`,pythonWalkthrough:`1. With start = 0, end advances through 1, 2, and 9 and stops at index 2. The run has length 3. Set best to 4, remember previous_length = 3, and move start to 3.
2. With start = 3, end advances to index 5. The current run is [2, 3, 4]. The comparison nums[1] <= nums[3] is 2 <= 2, so the last value of the previous run can change from 9 to 2. Take previous_length + length = 3 + 3 = 6.
3. With start = 6, the remaining run is [0, 1]. The comparisons are nums[4] <= nums[6] and nums[5] <= nums[7], or 3 <= 0 and 4 <= 1. Both are false, and the one-run candidate of 3 is smaller than best.
4. Set start to 8. The loop ends and returns 6. The input array still contains the original values.`}],s={id:3738,date:e,comparison:n,solutions:t};export{n as comparison,e as date,s as default,a as id,t as solutions};
