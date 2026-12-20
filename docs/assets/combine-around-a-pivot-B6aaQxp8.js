const t=`Set the bit at index \`pivot\` to 1. Return the **length of the run of 1s that includes it**. Indices start at 0.

Write \`solve(ending, starting, pivot)\` using the counts of 1s ending and starting at each index. Aim for O(1) time.

**Examples**

\`\`\`text
ending = [1, 2, 0, 1]
starting = [2, 1, 0, 1]
pivot = 2
Output = 4
\`\`\`

In \`[1, 1, 0, 1]\`, changing the 0 joins two 1s on the left and one on the right.

\`\`\`text
ending = [1, 2, 0, 0, 1]
starting = [2, 1, 0, 0, 1]
pivot = 4
Output = 1
\`\`\`

In \`[1, 1, 0, 0, 1]\`, the last 1 stands alone.`,n=[{title:"Count the pivot once",intuition:"Once the middle bit is 1, every adjacent 1 on either side belongs to the same run.",approach:"Read ending[pivot − 1] and starting[pivot + 1]. Use 0 for a missing side. Add the two counts and 1 for the pivot.",hints:["Where does the run on the left end?","How many times should the pivot count if it was already 1?"],code:`function solve(ending, starting, pivot) {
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
    RETURN the sum of both lengths and the one pivot bit`},walkthrough:`1. The pivot is index 2.
2. On the left, ending[1] = 2. On the right, starting[3] = 1.
3. Count the pivot once. Return 2 + 1 + 1 = 4.`,pythonWalkthrough:`1. The pivot is index 2.
2. On the left, ending[1] = 2. On the right, starting[3] = 1.
3. Count the pivot once. Return 2 + 1 + 1 = 4.`,explanation:"The two lookups exclude the pivot, so they stay valid when its value changes. This is why prefix and suffix DP can test a change without scanning the array again.",timeComplexity:"O(1) per pivot with the supplied tables",spaceComplexity:"O(1) auxiliary space per pivot",variables:{n:"length of each precomputed table"},example:`ending = [1, 2, 0, 1]
starting = [2, 1, 0, 1]
pivot = 2
Output = 4`}],e=[{args:[[1,2,0,1],[2,1,0,1],2],want:4},{args:[[1,2,0,0,1],[2,1,0,0,1],4],want:1},{args:[[1,2,3,0,1,2],[3,2,1,0,2,1],3],want:6},{args:[[1,2,3,0,0,1,0],[3,2,1,0,0,1,0],5],want:1},{args:[[0],[0],0],want:1},{args:[[1],[1],0],want:1},{args:[[0,1,2],[0,2,1],0],want:3},{args:[[1,2,0],[2,1,0],2],want:3},{args:[[0,1,2,3,0],[0,3,2,1,0],2],want:3},{args:[[0,0,0],[0,0,0],1],want:1}],i={question:"Which two counts touch the bit you change?",answer:"The run ending one place to its left and the run starting one place to its right."},o={descriptionMarkdown:t,solutions:n,cases:e,designCheck:i};export{e as cases,o as default,t as descriptionMarkdown,i as designCheck,n as solutions};
