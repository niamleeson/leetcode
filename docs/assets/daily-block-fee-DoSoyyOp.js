const e="Split two aligned arrays into consecutive, nonempty blocks, covering every index exactly once. Both arrays have length n. `P[end]` is the sum of `nums` from index 0 up to but excluding end. `W[end]` is the corresponding prefix sum of `cost`. Both prefix arrays start with zero.\n\nA block `[start, end)` costs `P[end] * (W[end] - W[start]) + fee`. The first factor includes every number before end, even numbers in earlier blocks. The weight difference includes only the current block. Charge the same fixed fee once per block. Write `solve(nums, cost, fee)` to return the minimum total price. An empty input costs zero. You may assume n ≤ 1,000 and every input value and the fee are integers from 0 through 1,000.\n\n**Examples**\n\n```text\nnums = [2, 1, 3]\ncost = [3, 2, 1]\nfee = 4\nOutput = 29\n```\n\n```text\nnums = [1, 1, 1]\ncost = [1, 1, 1]\nfee = 10\nOutput = 19\n```",n={question:"You just chose [start, end) as the first block of a suffix. Which prices are settled, and which saved entry gives the whole remaining bill? How many possible values of end must the first position consider?",answer:"The two prefix arrays settle the first block's base price, and one fixed fee is due for that block. The rest costs dp[end], independent of how many earlier blocks there were. At start 0, any end from 1 through n is legal."},t=[{title:"Choose block boundaries with a fixed fee",intuition:"The first block can end at any later boundary. Prefix sums let you price each choice immediately. Once its end is fixed, the remaining bill depends only on where the next block starts.",approach:"Build both prefix arrays and set dp[n] to zero. Visit start in decreasing order so every dp[end] you may need is ready. For each end from start + 1 through n, add the block price, its fee and dp[end]. Store the smallest total and return dp[0].",hints:["Why is end equal to n valid for a half-open block? What would end equal to start mean?","Which prefix sum is used directly, and which must have its starting prefix subtracted?","When two plans have different first blocks, what else belongs in their price comparison besides those first blocks?"],code:`function solve(nums, cost, fee) {
    const n = nums.length;
    const P = Array(n + 1).fill(0);
    const W = Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        P[i + 1] = P[i] + nums[i];
        W[i + 1] = W[i] + cost[i];
    }

    const dp = Array(n + 1).fill(0);
    for (let start = n - 1; start >= 0; start--) {
        let best = Infinity;
        for (let end = start + 1; end <= n; end++) {
            const blockPrice = P[end] * (W[end] - W[start]) + fee;
            best = Math.min(best, blockPrice + dp[end]);
        }
        dp[start] = best;
    }
    return dp[0];
}`,pythonCode:`def solve(nums, cost, fee):
    n = len(nums)
    P = [0] * (n + 1)
    W = [0] * (n + 1)
    for i in range(n):
        P[i + 1] = P[i] + nums[i]
        W[i + 1] = W[i] + cost[i]

    dp = [0] * (n + 1)
    for start in range(n - 1, -1, -1):
        best = float("inf")
        for end in range(start + 1, n + 1):
            block_price = P[end] * (W[end] - W[start]) + fee
            best = min(best, block_price + dp[end])
        dp[start] = best
    return dp[0]`,englishPseudocode:{javascript:`FUNCTION find the cheapest partition with a fixed fee
    Build number and weight prefix sums with a zero at boundary zero
    Set the empty suffix price to zero
    Visit each start boundary from right to left
        For each possible later end boundary, including the end of the array
            Multiply the number prefix at end by the weight in this block
            Add one fee and the saved price of the suffix at end
        Save the smallest total for this start boundary
    Return the saved price at boundary zero`,python:`FUNCTION find the cheapest partition with a fixed fee
    Store cumulative sums for nums and cost at all boundaries
    Give the empty suffix cost zero
    For each earlier start in backward order
        Try every end strictly greater than start
            Price the block using the global number prefix and the local weight difference
            Add this block's fee and the best suffix starting at end
        Record the cheapest complete option
    Return the first suffix price`},walkthrough:`1. For nums = [2, 1, 3] and cost = [3, 2, 1], the number prefixes are [0, 2, 3, 6] and the weight prefixes are [0, 3, 5, 6]. There is nothing to pay at boundary 3.
2. From start 2, the last block costs 6 × 1 + 4 = 10. From start 1, ending at 2 costs 3 × 2 + 4 + 10 = 20. Ending at 3 costs 6 × 3 + 4 = 22. Save 20.
3. From start 0, compare totals 2 × 3 + 4 + 20 = 30, 3 × 5 + 4 + 10 = 29, and 6 × 6 + 4 = 40. Return 29. The blocks are [0, 2) and [2, 3).`,pythonWalkthrough:`1. At boundary 3 the suffix costs zero. At boundary 2 only end = 3 is legal. P[3] is 6 and the weight difference is 1, so dp[2] = 10 including the fee.
2. For dp[1], the loop over ends 2 and 3 compares totals 20 and 22. Save 20. For dp[0], ends 1, 2, and 3 give totals 30, 29, and 40.
3. The completed table is [29, 20, 10, 0]. Return its first entry, 29.`,explanation:"Every partition of a nonempty suffix has one first end boundary. The prefix lookups price that block exactly, including its one fee. For any fixed end, the cheapest completion is dp[end], since the remaining block prices depend on their boundaries and the original arrays. Trying all first ends therefore covers all partitions without rebuilding each one. There are n(n + 1)/2 candidate blocks, each priced in constant time.",timeComplexity:"O(n²)",spaceComplexity:"O(n) auxiliary space",variables:{n:"number of aligned positions in nums and cost"},example:`nums = [2, 1, 3]
cost = [3, 2, 1]
fee = 4
Output = 29`}],s=[{args:[[2,1,3],[3,2,1],4],want:29},{args:[[1,1,1],[1,1,1],10],want:19},{args:[[],[],7],want:0},{args:[[5],[3],2],want:17},{args:[[4,2],[1,1],0],want:10},{args:[[4,2],[0,0],3],want:3},{args:[[0,0,0],[9,2,1],0],want:0}],r={descriptionMarkdown:e,designCheck:n,solutions:t,cases:s};export{s as cases,r as default,e as descriptionMarkdown,n as designCheck,t as solutions};
