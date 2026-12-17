const t=`Write solve(ending, starting, pivot). The two tables come from the same nonempty array of zeros and ones. ending[i] counts consecutive ones ending at i, and starting[i] counts consecutive ones starting at i. pivot is a valid zero-based index.

You may set the bit at pivot to 1, even if it is already 1. Return the maximum length of a run of ones that includes pivot. Use the supplied tables to answer in constant time.

**Examples**

\`\`\`text
ending = [1, 2, 3, 0, 1, 2]
starting = [3, 2, 1, 0, 2, 1]
pivot = 3
Output = 6
\`\`\`

The underlying bits are [1, 1, 1, 0, 1, 1]. Changing index 3 to 1 connects three ones on the left and two on the right.

\`\`\`text
ending = [1, 2, 3, 0, 0, 1, 0]
starting = [3, 2, 1, 0, 0, 1, 0]
pivot = 5
Output = 1
\`\`\`

The bit at index 5 is already 1 and both neighbors are zero. The run of length 3 at the start lies outside the requested position.`,e=[{title:"Join two runs at one index",intuition:"Cover the pivot with a finger. The run approaching from the left must end immediately before your finger. The run on the right must begin immediately after it. The tables give the sizes of those two pieces, and the pivot supplies one more bit.",approach:"Read ending[pivot − 1] if a left neighbor exists, otherwise use 0. Read starting[pivot + 1] if a right neighbor exists, otherwise use 0. Add the two lengths and 1 for the pivot.",hints:["Which entry counts ones that touch the pivot from the left without including the pivot itself?","What contribution should a missing neighbor make? How many times should the pivot appear in the sum?"],code:`function solve(ending, starting, pivot) {
    const left = pivot > 0 ? ending[pivot - 1] : 0;
    const right = pivot + 1 < starting.length ? starting[pivot + 1] : 0;
    return left + 1 + right;
}`,pythonCode:`def solve(ending, starting, pivot):
    left = ending[pivot - 1] if pivot > 0 else 0
    right = starting[pivot + 1] if pivot + 1 < len(starting) else 0
    return left + 1 + right`,englishPseudocode:{javascript:`FUNCTION find the run through the chosen pivot
    Read the ending length one index to the left, using zero at the left edge
    Read the starting length one index to the right, using zero at the right edge
    RETURN left length plus one for the pivot plus right length`,python:`FUNCTION find the run through the chosen pivot
    Take zero for a missing left neighbor or its ending length otherwise
    Take zero for a missing right neighbor or its starting length otherwise
    RETURN the sum of both lengths and the one pivot bit`},walkthrough:`1. Choose pivot = 3 in the first example. The left neighbor exists at index 2, so read ending[2] = 3.
2. The right neighbor exists at index 4. Read starting[4] = 2.
3. With the pivot set to 1, the three pieces touch. Return 3 + 1 + 2 = 6.`,pythonWalkthrough:`1. With pivot = 3, the left-boundary test succeeds. Set left to ending[2], which is 3.
2. The right-boundary test also succeeds. Set right to starting[4], which is 2.
3. Count index 3 once. The expression left + 1 + right returns 6.`,explanation:"The left and right entries measure the longest runs touching the pivot from either side. Their index ranges are disjoint, even when the pivot was already 1. The sum therefore counts each bit exactly once. Scanning outward from scratch takes up to O(n) time per pivot. On an array of all ones, doing that at all n pivots takes O(n²) time. Two O(n) passes build both tables once. With at most two lookups per pivot, the total for all n pivots is O(n), including the table construction. This is a cue for prefix/suffix DP. When trying different split or edit positions repeats the same work on either side, ask what fact about each prefix and each suffix would let you score a position immediately.",timeComplexity:"O(1) per pivot with the supplied tables",spaceComplexity:"O(1) auxiliary space per pivot",variables:{n:"length of each precomputed table"},example:`ending = [1, 2, 3, 0, 1, 2]
starting = [3, 2, 1, 0, 2, 1]
pivot = 3
Output = 6`}],n=[{args:[[1,2,3,0,1,2],[3,2,1,0,2,1],3],want:6},{args:[[1,2,3,0,0,1,0],[3,2,1,0,0,1,0],5],want:1},{args:[[0],[0],0],want:1},{args:[[1],[1],0],want:1},{args:[[0,1,2],[0,2,1],0],want:3},{args:[[1,2,0],[2,1,0],2],want:3},{args:[[0,1,2,3,0],[0,3,2,1,0],2],want:3},{args:[[0,0,0],[0,0,0],1],want:1}],i={question:"In [1, 1, 1, 0, 1, 0, 1], set index 3 to 1. Which two entries would you read from your tables? Explain why distant ones and the pivot itself must stay out of those two counts. How much work would you do to try every pivot?",answer:"Use the length ending at index 2 (3) and the length starting at index 4 (1). The run across index 3 has length 3 + 1 + 1 = 5. The zero at index 5 cuts off the final one. Building the tables takes two linear passes and scoring every pivot takes one more."},o={descriptionMarkdown:t,solutions:e,cases:n,designCheck:i};export{n as cases,o as default,t as descriptionMarkdown,i as designCheck,e as solutions};
