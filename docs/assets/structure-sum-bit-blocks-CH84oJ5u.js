const t=`A one-based Fenwick tree stores a sum for the block ending at each index. Slot zero is a dummy. Given block sums and an endpoint within the tree (below one billion), return the prefix sum through that endpoint. A query of zero returns zero. Use the fact that i & -i gives the width from the preceding exercise.

**Examples**

\`\`\`text
blocks = [0, 2, 5, 4, 10, 6, 7, 8]
end = 7
Output = 25
\`\`\`

\`\`\`text
blocks = [0, 2, 5, 4, 10]
end = 3
Output = 9
\`\`\``,e=[{title:"Read a Fenwick prefix from disjoint blocks",intuition:"The last block contributes a whole suffix of the prefix. Jump before it and repeat on the smaller prefix.",hints:["Why should the next block end before the one you just used?"],approach:"Read each block sum and use its width to land on the last uncovered position.",explanation:"Each jump clears the lowest set bit of the endpoint and covers a disjoint block.",code:`function solve(blocks, end) {
    let total = 0;
    while (end > 0) {
        total += blocks[end];
        const width = end & -end;
        end -= width;
    }
    return total;
}`,pythonCode:`def solve(blocks, end):
    total = 0
    while end > 0:
        total += blocks[end]
        width = end & -end
        end -= width
    return total`,englishPseudocode:{javascript:`FUNCTION read a fenwick prefix from disjoint blocks
    Start the prefix total at zero.
    While any positions remain uncovered:
        Add the block ending at the current position.
        Jump left over that entire block.
    Return the total.`,python:`FUNCTION read a fenwick prefix from disjoint blocks
    Start the prefix total at zero.
    While any positions remain uncovered:
        Add the block ending at the current position.
        Jump left over that entire block.
    Return the total.`},walkthrough:`At 7 add 8, then jump over its one position to 6.
At 6 add 7 for positions 5–6, bringing the total to 15. Jump to 4.
At 4 add 10 for positions 1–4, bringing the total to 25.
Jump to 0. Return 25.`,pythonWalkthrough:`At 7 add 8, then jump over its one position to 6.
At 6 add 7 for positions 5–6, bringing the total to 15. Jump to 4.
At 4 add 10 for positions 1–4, bringing the total to 25.
Jump to 0. Return 25.`,timeComplexity:"O(log N)",spaceComplexity:"O(1)",variables:{N:"Number of tree slots, excluding the dummy slot."},example:`blocks = [0, 2, 5, 4, 10, 6, 7, 8]
end = 7
Output = 25`}],n=[{args:[[0,2,5,4,10,6,7,8],7],want:25},{args:[[0,2,5,4,10],3],want:9},{args:[[0,2],0],want:0}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
