const e="2026-12-20",a=2104,t={kind:"different-approach",summary:"The catalog grows every subarray. The daily solution counts how many subarrays use each value as an extreme.",details:["The catalog updates a running minimum and maximum for each start, using O(n²) time and O(1) extra space.","The daily solution uses a stack of indices to find both boundaries in O(n) time and O(n) extra space."]},n=[{title:"Count how often each value is the maximum or minimum",code:`var subArrayRanges = function(nums) {
    const n = nums.length;

    function sumExtremes(maximum) {
        const stack = [];
        let total = 0;
        for (let right = 0; right <= n; right++) {
            while (stack.length) {
                const mid = stack[stack.length - 1];
                if (right < n) {
                    const keep = maximum
                        ? nums[mid] > nums[right]
                        : nums[mid] < nums[right];
                    if (keep) break;
                }

                stack.pop();
                const left = stack.length ? stack[stack.length - 1] : -1;
                const ways = (mid - left) * (right - mid);
                total += nums[mid] * ways;
            }
            if (right < n) stack.push(right);
        }
        return total;
    }

    return sumExtremes(true) - sumExtremes(false);
};`,pythonCode:`class Solution:
    def subArrayRanges(self, nums: list[int]) -> int:
        n = len(nums)

        def sum_extremes(maximum):
            stack = []
            total = 0
            for right in range(n + 1):
                while stack:
                    mid = stack[-1]
                    if right < n:
                        keep = (nums[mid] > nums[right] if maximum
                                else nums[mid] < nums[right])
                        if keep:
                            break

                    stack.pop()
                    left = stack[-1] if stack else -1
                    ways = (mid - left) * (right - mid)
                    total += nums[mid] * ways
                if right < n:
                    stack.append(right)
            return total

        return sum_extremes(True) - sum_extremes(False)`,intuition:"In [1, 3, 3], the last 3 is the maximum of [3], [3, 3] and [1, 3, 3]. Give it credit for all three at once. If a value appears twice, let the copy farther right win the tie. Count minima the same way, then subtract their total.",approach:"Run two stack scans. In the maximum scan, keep indices whose values strictly decrease. When a new value is at least as large as the top, pop that index mid. The new stack top is the previous larger value, and right is the first later value at least as large. Count the starts and ends between those limits. Reverse the comparisons to count minima.",hints:["Can you sum all the maxima and all the minima separately?","If index 2 can use starts 0, 1, 2 and ends 2, 3, how many subarrays does it represent?","When equal values meet, pop the earlier one. Which copy then gets to represent a subarray containing both?"],explanation:`Fix a maximum at index mid. Its left boundary is the closest earlier index with a strictly larger value. Its right boundary is the closest later index with a larger or equal value. Missing boundaries become −1 and n. A valid subarray can start anywhere from left + 1 through mid and end anywhere from mid through right − 1. Each start pairs with every end, giving (mid − left) × (right − mid) choices.

Popping an index reveals its left boundary. The current index supplies the right boundary. If we reach n first, every remaining index can extend to the last element. We empty the stack without reading nums[n].

The strict comparison on the left and the inclusive one on the right assign each subarray to its rightmost maximum exactly once. Reversing the inequalities does the same for its minimum. The difference of the totals is the sum of all ranges.`,timeComplexity:"O(n)",spaceComplexity:"O(n) auxiliary space",variables:{n:"number of elements in nums"},timeComplexityBreakdown:{variables:"n is the length of the array.",phases:[{label:"Push each index once per scan",cost:"O(n)"},{label:"Pop each index once per scan and count its subarrays",cost:"O(n)"}],simplifications:["One iteration may pop many indices, but each popped index leaves the stack permanently.","Two linear scans still take O(n) time."],note:"A strictly decreasing array can leave all n indices on the maximum stack until the final step."},example:`nums = [1, 3, 3]
Output = 4`,notes:["Ties go to the later index in both passes. Otherwise a subarray with equal extremes might count twice.","The two nonzero ranges come from [1, 3] and [1, 3, 3]. Both contribute 2."],walkthrough:`nums = [1, 3, 3]. Stack entries are indices.

1. sumExtremes(true) pushes 0. At right = 1, pop 0. The only start and end are both 0. Add 1 × 1 = 1.
2. Push 1. At right = 2 the next 3 wins the tie. Pop 1 with left = −1. There are 2 starts and 1 end. Add 3 × 2 = 6.
3. Push 2. At right = 3, pop 2 with left = −1. Add 3 × 3 = 9. The maximum total is 16.

4. sumExtremes(false) pushes 0 and 1. At right = 2, pop 1 with left = 0. Add 3 × 1 = 3, then push 2.
5. At right = 3, pop 2 with left = 0. Add 3 × 2 = 6. Pop 0 with left = −1. Add 1 × 3 = 3. The minimum total is 12.
6. Return 16 − 12 = 4.`,pythonWalkthrough:`nums = [1, 3, 3]. Each pass starts with stack = [] and total = 0.

1. sum_extremes(True) appends index 0. The 3 at index 1 pops 0 and adds 1. Append 1.
2. At right = 2, the equal 3 pops index 1. left = −1, ways = 2 × 1. Add 6, then append 2.
3. At right = 3, pop 2. ways = 3 × 1, so add 9. Return 16.

4. sum_extremes(False) appends indices 0 and 1. The second 3 pops 1. The new top is 0, so ways = 1 × 1. Add 3. Append index 2.
5. The final iteration pops 2 and then 0. Add 3 × 2 = 6 and 1 × 3 = 3. Return 12.
6. Subtract the totals. The answer is 4.`,englishPseudocode:{javascript:`FUNCTION sum all subarray ranges
    FUNCTION sum one kind of extreme
        Start an empty stack of indices and a total of zero
        For each right boundary from zero through the array length
            While the stack has a top index
                Stop popping if the top still wins against the current value
                Pop the middle index and read its left boundary, or use minus one
                Multiply the number of possible starts by the number of possible ends
                Add the middle value times this count to the total
            Push the right index if it is inside the array
        Return the total
    Return the maximum total minus the minimum total`,python:`CLASS Solution
    FUNCTION sum all subarray ranges
        FUNCTION sum one kind of extreme
            Start an empty stack of indices and a total of zero
            For each right boundary from zero through the array length
                While the stack has a top index
                    Stop popping if the top still wins against the current value
                    Pop the middle index and read its left boundary, or use minus one
                    Multiply the number of possible starts by the number of possible ends
                    Add the middle value times this count to the total
                Push the right index if it is inside the array
            Return the total
        Return the maximum total minus the minimum total`}}],s={date:e,id:2104,comparison:t,solutions:n};export{t as comparison,e as date,s as default,a as id,n as solutions};
