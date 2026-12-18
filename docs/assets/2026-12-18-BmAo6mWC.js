const s=3500,e="2026-12-18",t={kind:"same-approach",summary:"Both solutions use prefix sums and a right-to-left DP to try every possible end of the first block.",details:["The catalog uses an inclusive last index j. The daily solution uses end = j + 1, the boundary where the next block begins.","The daily solution computes the extra charge once per start. That value stays the same regardless of where the first block ends."]},n=[{title:"Charge the suffix at each block start",code:`var minimumCost = function(nums, cost, k) {
    const n = nums.length;
    const prefix = Array(n + 1).fill(0);
    const weight = Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + nums[i];
        weight[i + 1] = weight[i] + cost[i];
    }

    const dp = Array(n + 1).fill(Infinity);
    dp[n] = 0;
    for (let start = n - 1; start >= 0; start--) {
        // Every block start adds one charge to the entire remaining suffix.
        const charge = k * (weight[n] - weight[start]);
        for (let end = start + 1; end <= n; end++) {
            const base = prefix[end] * (weight[end] - weight[start]);
            dp[start] = Math.min(dp[start], base + charge + dp[end]);
        }
    }
    return dp[0];
};`,pythonCode:`class Solution:
    def minimumCost(self, nums: list[int], cost: list[int], k: int) -> int:
        n = len(nums)
        prefix = [0] * (n + 1)
        weight = [0] * (n + 1)
        for i in range(n):
            prefix[i + 1] = prefix[i] + nums[i]
            weight[i + 1] = weight[i] + cost[i]

        dp = [float("inf")] * n + [0]
        for start in range(n - 1, -1, -1):
            # Every block start adds one charge to the entire remaining suffix.
            charge = k * (weight[n] - weight[start])
            for end in range(start + 1, n + 1):
                base = prefix[end] * (weight[end] - weight[start])
                dp[start] = min(dp[start], base + charge + dp[end])
        return dp[0]`,intuition:"Try splitting [3, 1, 4] into [3, 1] | [4]. The first block pays one extra k per unit of weight. The second pays two. Imagine collecting those charges one at a time. At the very first start, collect k from every unit in the array. At the second start, collect k again from every unit still to the right, including that start. Each unit now pays exactly the right number of times.",approach:"Let prefix[t] and weight[t] sum the first t entries of nums and cost. For each start, try every nonempty first block [start, end). Its base price uses prefix[end] for all numbers through this block and weight[end] − weight[start] for just this block. Add k × (weight[n] − weight[start]) for opening the block and dp[end] for the rest. Keep the cheapest choice. Work backward from dp[n] = 0.",hints:["If a block ends just before end, where does the sum of nums begin? Where does the sum of cost begin?","Suppose three blocks weigh A, B and C. Can you rewrite A + 2B + 3C as the sum of three suffix totals?","A block opening at start adds k times the remaining weight. Which part of this charge changes when you try a different end?","After you choose [start, end), all future block starts are at or after end. Which previously solved suffix can you reuse?"],englishPseudocode:{javascript:`FUNCTION find the minimum total cost
    Build two prefix tables starting at zero
    At boundary i, store the sum of the first i numbers and the first i weights
    Set the empty suffix price to zero and all other prices to infinity
    For each start from the last index back to zero
        Multiply k by the total weight from start to the end of the array
        Keep this charge for every choice of the first block
        For each end from start + 1 through n
            Subtract the weight before start from the weight before end
            Multiply that block weight by the sum of all numbers before end
            Add the charge and the cheapest remaining price at end
            Keep the lowest total at start
    Return the price at index zero`,python:`CLASS Solution
    FUNCTION find the minimum total cost
        Build two prefix tables starting at zero
        At boundary i, store the sum of the first i numbers and the first i weights
        Set the empty suffix price to zero and all other prices to infinity
        For each start from the last index back to zero
            Multiply k by the total weight from start to the end of the array
            Keep this charge for every choice of the first block
            For each end from start + 1 through n
                Subtract the weight before start from the weight before end
                Multiply that block weight by the sum of all numbers before end
                Add the charge and the cheapest remaining price at end
                Keep the lowest total at start
        Return the price at index zero`},explanation:`A direct recurrence seems to need the block number. Consider three consecutive blocks of weights A, B and C. Divide the extra cost by k and regroup it.

A + 2B + 3C = (A + B + C) + (B + C) + C

Each parenthesis is the remaining weight at a block start. This works for any partition because an element in block i lies in exactly i of those suffixes. Include the first start at index 0 so that even a single block pays once.

Define dp[start] as the least remaining price after earlier starts have already paid their charges. It includes the base prices of all remaining blocks and the charges for starts from here onward. The sums of nums still begin at index 0.

For a chosen end, pay the base price of [start, end) and the one suffix charge at start. Every contribution left belongs to dp[end]. Any cheaper way to finish at end would improve the whole partition, so using the minimum there is safe. Every valid partition has exactly one first end. Trying all ends therefore gives the minimum at start, and dp[0] covers the whole array.`,timeComplexity:"O(n²)",spaceComplexity:"O(n) auxiliary space",variables:{n:"number of elements in nums and cost"},timeComplexityBreakdown:{variables:"n is the length of each input array.",phases:[{label:"Build prefix, weight and the initial DP table",cost:"O(n)"},{label:"Compute one suffix charge at each start",cost:"O(n)"},{label:"Check all pairs of boundaries with start < end",cost:"O(n²)"}],simplifications:["There are n choices of end at start 0, then n − 1, down to 1.","n + (n − 1) + … + 1 = n(n + 1) / 2. Each choice takes constant time, giving O(n²)."],note:"With n = 1,000 there are 500,500 candidate blocks. Each of the three tables stores n + 1 values."},example:`nums = [3, 1, 4]
cost = [4, 6, 6]
k = 1
Output = 110`,notes:["For the split [3, 1] | [4], the base prices add to 40 + 48 = 88. The starts add 16 + 6 = 22. This redistributes the same 110 across different steps.","The last block uses the full nums total of 8 even though its only value is 4. Subtract the left prefix only for the cost array.","The total weight is at most 1,000,000 and the largest multiplier is at most 2,000,000. Totals can exceed a 32-bit integer but stay within JavaScript’s safe integer range."],walkthrough:`Use nums = [3, 1, 4], cost = [4, 6, 6] and k = 1. A block [start, end) stops just before end.

1. Build prefix = [0, 3, 4, 8] and weight = [0, 4, 10, 16]. Set dp[3] = 0. No blocks are needed after the last element.

2. At start = 2, charge = 16 − 10 = 6. The only block ends at 3. It costs 8 × 6 + 6 + dp[3] = 54, so dp[2] = 54.

3. At start = 1, charge = 16 − 4 = 12. Ending at 2 costs 4 × 6 + 12 + 54 = 90. Ending at 3 costs 8 × 12 + 12 + 0 = 108. Save dp[1] = 90.

4. At start = 0, charge = 16. Try all three ends.
   end = 1 gives 3 × 4 + 16 + 90 = 118.
   end = 2 gives 4 × 10 + 16 + 54 = 110.
   end = 3 gives 8 × 16 + 16 + 0 = 144.

5. The final table is [110, 90, 54, 0]. Return dp[0] = 110. The winning first block ends at 2, so the split is [3, 1] | [4]. The original formula gives (4 + 1) × 10 + (8 + 2) × 6 = 50 + 60 = 110.`,pythonWalkthrough:`Use nums = [3, 1, 4], cost = [4, 6, 6] and k = 1. A block [start, end) stops just before end.

1. Build prefix = [0, 3, 4, 8] and weight = [0, 4, 10, 16]. The list dp starts as [∞, ∞, ∞, 0]. No blocks are needed after the last element.

2. The reverse range begins at start = 2, so charge = 16 − 10 = 6. The only block ends at 3. It costs 8 × 6 + 6 + dp[3] = 54, so dp[2] = 54.

3. At start = 1, charge = 16 − 4 = 12. Ending at 2 costs 4 × 6 + 12 + 54 = 90. Ending at 3 costs 8 × 12 + 12 + 0 = 108. Save dp[1] = 90.

4. At start = 0, charge = 16. The range from start + 1 to n + 1 visits ends 1, 2 and 3.
   end = 1 gives 3 × 4 + 16 + 90 = 118.
   end = 2 gives 4 × 10 + 16 + 54 = 110.
   end = 3 gives 8 × 16 + 16 + 0 = 144.

5. The final table is [110, 90, 54, 0]. The method returns dp[0] = 110. The winning first block ends at 2, so the split is [3, 1] | [4]. The original formula gives (4 + 1) × 10 + (8 + 2) × 6 = 50 + 60 = 110.`}],a={id:3500,date:e,comparison:t,solutions:n};export{t as comparison,e as date,a as default,s as id,n as solutions};
