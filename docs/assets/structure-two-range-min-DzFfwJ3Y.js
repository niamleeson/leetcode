const t=`Minima gives the minimum for every contiguous block of the same width, indexed by its starting position. A query from left through right is at least one block wide and at most two blocks wide. Given valid indices and width, return the query minimum from just two block reads.

**Examples**

\`\`\`text
minima = [4, 2, 2, 1]
width = 2
left = 1
right = 3
Output = 2
\`\`\`

\`\`\`text
minima = [7, 3, 1]
width = 2
left = 0
right = 3
Output = 1
\`\`\``,e=[{title:"Read two saved blocks for a range minimum",intuition:"Align one block with each edge. The length bounds ensure they overlap or meet and stay inside the query.",hints:["If a block ends at right, where does it begin?"],approach:"Look up the left-aligned block, find the start of the right-aligned block, and compare their minima.",explanation:"A sparse table supplies a suitable power-of-two width for any static range query.",code:`function solve(minima, width, left, right) {
    const lastStart = right - width + 1;
    return Math.min(minima[left], minima[lastStart]);
}`,pythonCode:`def solve(minima, width, left, right):
    last_start = right - width + 1
    return min(minima[left], minima[last_start])`,englishPseudocode:{javascript:`FUNCTION read two saved blocks for a range minimum
    Align the second block so it ends at the final requested position.
    Read the minima for the first and last blocks.
    Return their smaller value.`,python:`FUNCTION read two saved blocks for a range minimum
    Align the second block so it ends at the final requested position.
    Read the minima for the first and last blocks.
    Return their smaller value.`},walkthrough:`The query covers positions 1–3.
The first width-two block starts at 1, so its minimum is 2.
The last starts at 2 and ends at 3. Its minimum is also 2.
Position 2 is covered twice, which preserves the minimum. Return 2.`,pythonWalkthrough:`The query covers positions 1–3.
The first width-two block starts at 1, so its minimum is 2.
The last starts at 2 and ends at 3. Its minimum is also 2.
Position 2 is covered twice, which preserves the minimum. Return 2.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`minima = [4, 2, 2, 1]
width = 2
left = 1
right = 3
Output = 2`}],i=[{args:[[4,2,2,1],2,1,3],want:2},{args:[[7,3,1],2,0,3],want:1},{args:[[5],1,0,0],want:5}],n={descriptionMarkdown:t,solutions:e,cases:i};export{i as cases,n as default,t as descriptionMarkdown,e as solutions};
