const t=`Write solve(cost, k, starts). cost holds the positive weights of 1 to 1,000 items. Each weight and k are integers from 1 to 1,000. starts lists the zero-based first index of every block. It begins with 0, is strictly increasing, and ends before cost.length. Each block ends just before the next start or at the end of the array.

Number the blocks 1, 2, 3, and so on from left to right. A block contributes k × its block number × its total weight in surcharges. Return the total surcharge by charging the suffix at each start. The partition is already chosen. This task needs only the weights.

**Examples**

\`\`\`text
cost = [4, 6, 6]
k = 1
starts = [0, 2]
Output = 22
\`\`\`

Block 1 weighs 10 and block 2 weighs 6. Their charges are 10 and 12. Equivalently, charge all 16 units of weight at start 0, then charge the last 6 units again at start 2.

\`\`\`text
cost = [2, 5, 1, 3]
k = 2
starts = [0, 1, 3]
Output = 46
\`\`\`

The suffix weights at 0, 1, and 3 are 11, 9, and 3. Multiplying their sum by 2 gives 46.`,e={question:"Consider one item in block 3. Which starts should charge it, how much does each add, and why must the calculation include start 0?",answer:"The first three starts all lie at or before that item, so each adds k times its weight. Later starts lie beyond it. Start 0 supplies the first charge to every item, including items in block 1."},s=[{title:"Charge each block start to its suffix",intuition:"Read the array from left to right. At each block start, every item from that position onward moves up one price level. Its weight therefore owes one additional copy of k, even if another block begins later.",approach:"Build a prefix-weight table W with W[0] = 0. At each start, W[n] − W[start] is the weight still ahead, including the item at start. Add k times that suffix weight to the answer.",hints:["If there is just one block, which weights receive the first charge?","When a new block begins, how many extra charges does an item in a later block receive from this single start?"],explanation:"An item in block b belongs to exactly b of the suffixes, one for each start at or before its index. Summing the charges by start therefore counts that item’s weight exactly b times. This is the same total as charging k × b within each block, and it gives the surcharge of a new start from just its index.",code:`function solve(cost, k, starts) {
    const W = [0];
    for (let i = 0; i < cost.length; i++) {
        W.push(W[i] + cost[i]);
    }

    const totalWeight = W[cost.length];
    let surcharge = 0;
    for (const start of starts) {
        surcharge += k * (totalWeight - W[start]);
    }
    return surcharge;
}`,pythonCode:`def solve(cost, k, starts):
    W = [0]
    for weight in cost:
        W.append(W[-1] + weight)

    total_weight = W[-1]
    surcharge = 0
    for start in starts:
        surcharge += k * (total_weight - W[start])
    return surcharge`,englishPseudocode:{javascript:`FUNCTION total the surcharge for these starts
    Build a weight prefix table beginning with zero
    Save the final prefix as the total weight
    Begin the surcharge at zero
    FOR each block start, including zero
        Subtract the prefix before the start from the total weight
        Add k times that remaining weight to the surcharge
    RETURN the surcharge`,python:`FUNCTION total the surcharge for these starts
    Build a weight prefix table beginning with zero
    Save the final prefix as the total weight
    Begin the surcharge at zero
    FOR each block start, including zero
        Subtract the prefix before the start from the total weight
        Add k times that remaining weight to the surcharge
    RETURN the surcharge`},walkthrough:`1. With weights [4, 6, 6], build W = [0, 4, 10, 16]. totalWeight is 16.
2. The first start is 0. Add 1 × (16 − 0) = 16. Every item now has its first charge.
3. The next start is 2. Add 1 × (16 − 10) = 6. Only the final item gets a second charge. Return 22.`,pythonWalkthrough:`1. Append each running weight to form W = [0, 4, 10, 16]. W[-1] gives total_weight = 16.
2. For start = 0, W[0] is 0, so surcharge becomes 16.
3. For start = 2, the prefix before it weighs 10. Add the remaining 6 and return 22.`,timeComplexity:"O(n + b)",spaceComplexity:"O(n) auxiliary space",variables:{n:"number of item weights",b:"number of block starts"},example:`cost = [4, 6, 6]
k = 1
starts = [0, 2]
Output = 22`}],a=[{args:[[4,6,6],1,[0,2]],want:22},{args:[[2,5,1,3],2,[0,1,3]],want:46},{args:[[7],3,[0]],want:21},{args:[[4,6,6],2,[0]],want:32},{args:[[4,6,6],1,[0,1,2]],want:34},{args:[[1,2,9],2,[0,2]],want:42}],i={descriptionMarkdown:t,designCheck:e,solutions:s,cases:a};export{a as cases,i as default,t as descriptionMarkdown,e as designCheck,s as solutions};
