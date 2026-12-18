const e=`Write solve(nums, cost, queries). nums and cost have the same length, between 1 and 1,000, and their entries are integers from 1 to 1,000. Each query [start, end] describes a nonempty block from zero-based index start through end − 1.

A block’s base price is the sum of nums from index 0 through end − 1 multiplied by the sum of cost within the block. Return one base price per query in the given order. Queries can overlap. Leave out the surcharge involving k. Precompute both prefix sums so that each query takes constant time.

**Examples**

\`\`\`text
nums = [3, 1, 4]
cost = [4, 6, 6]
queries = [[0, 2], [2, 3]]
Output = [40, 48]
\`\`\`

The first block costs (3 + 1) × (4 + 6) = 40. The final block has weight 6, and its price still uses all three nums values, giving 8 × 6 = 48.

\`\`\`text
nums = [2, 5, 1]
cost = [3, 2, 4]
queries = [[1, 3], [0, 3], [1, 2]]
Output = [48, 72, 14]
\`\`\`

The first two queries end at 3, so both use a nums sum of 8. Moving the start changes the weight from 6 to 9. The last query ends at 2, so it uses 7 × 2.`,t={question:"Two blocks end at the same index but have different starts. Which factor in their prices stays the same? Where should the zero entry go in each prefix table?",answer:"P[i] and W[i] sum the first i entries of nums and cost, so P[0] and W[0] are zero. Both blocks use P[end]. Subtracting W[start] from W[end] removes only the cost entries before that block."},n=[{title:"Price one block with two prefix sums",intuition:"Imagine placing a marker at each end boundary. It records the total of nums seen since index 0. Moving the start of a block leaves that marker alone and changes only how much weight you are pricing.",approach:"Start P and W with a leading zero and append successive totals. For each [start, end], read P[end], subtract W[start] from W[end], and multiply. Append each result in query order.",hints:["What does a prefix of length end contain when end is 1?","Which prefix subtraction removes exactly the weights before start?"],explanation:"P[end] already includes every nums entry required by the definition, including entries belonging to earlier blocks. The cost multiplier includes only this block’s items, so it is W[end] − W[start]. Building the tables costs O(n) once and each of q independent queries needs three lookups.",code:`function solve(nums, cost, queries) {
    const P = [0];
    const W = [0];
    for (let i = 0; i < nums.length; i++) {
        P.push(P[i] + nums[i]);
        W.push(W[i] + cost[i]);
    }

    return queries.map(([start, end]) => {
        const blockWeight = W[end] - W[start];
        return P[end] * blockWeight;
    });
}`,pythonCode:`def solve(nums, cost, queries):
    P = [0]
    W = [0]
    for value, weight in zip(nums, cost):
        P.append(P[-1] + value)
        W.append(W[-1] + weight)

    prices = []
    for start, end in queries:
        block_weight = W[end] - W[start]
        prices.append(P[end] * block_weight)
    return prices`,englishPseudocode:{javascript:`FUNCTION price the requested blocks
    Start both prefix tables with zero
    FOR each pair of a value and its weight
        Append the new running value sum and the new running weight sum
    FOR each start and end in the given query order
        Subtract the weight prefix at start from the weight prefix at end
        Multiply this weight by the value prefix at end and save the price
    RETURN the saved prices`,python:`FUNCTION price the requested blocks
    Start both prefix tables with zero
    FOR each pair of a value and its weight
        Append the new running value sum and the new running weight sum
    FOR each start and end in the given query order
        Subtract the weight prefix at start from the weight prefix at end
        Multiply this weight by the value prefix at end and save the price
    RETURN the saved prices`},walkthrough:`1. The loop builds P = [0, 3, 4, 8] and W = [0, 4, 10, 16]. Every entry at index i describes i input elements.
2. For [0, 2], blockWeight is 10 − 0 = 10. P[2] is 4, so the first price is 40.
3. For [2, 3], blockWeight is 16 − 10 = 6. P[3] is 8, so the second price is 48. Return [40, 48].`,pythonWalkthrough:`1. Start P and W at [0]. Reading (3, 4), (1, 6), and (4, 6) builds P = [0, 3, 4, 8] and W = [0, 4, 10, 16].
2. The query (0, 2) gives block_weight = 10. Append 4 × 10 = 40.
3. The query (2, 3) gives block_weight = 6. Append 8 × 6 = 48, then return [40, 48].`,timeComplexity:"O(n + q)",spaceComplexity:"O(n) auxiliary space, plus O(q) for the output",variables:{n:"number of entries in nums and cost",q:"number of queries"},example:`nums = [3, 1, 4]
cost = [4, 6, 6]
queries = [[0, 2], [2, 3]]
Output = [40, 48]`}],s=[{args:[[3,1,4],[4,6,6],[[0,2],[2,3]]],want:[40,48]},{args:[[2,5,1],[3,2,4],[[1,3],[0,3],[1,2]]],want:[48,72,14]},{args:[[9],[7],[[0,1]]],want:[63]},{args:[[1,3],[8,2],[]],want:[]},{args:[[3,1,4],[4,6,6],[[1,2],[0,1],[1,2]]],want:[24,12,24]},{args:[[1e3,1e3,1e3],[1e3,1e3,1e3],[[2,3],[0,3]]],want:[3e6,9e6]}],i={descriptionMarkdown:e,designCheck:t,solutions:n,cases:s};export{s as cases,i as default,e as descriptionMarkdown,t as designCheck,n as solutions};
