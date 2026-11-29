const e=`Use those two operations and zero-cost matches throughout a table for “ab” and “ac”. Return two edits.

**Examples**

\`\`\`text
a = "ab"
b = "ac"
Output = 2
\`\`\`

\`\`\`text
a = "abc"
b = ""
Output = 3
\`\`\`

\`\`\`text
a = "a"
b = "a"
Output = 0
\`\`\``,n=[{title:"Fill the insertion and deletion table",intuition:"An edit sequence finishes by matching the last letters for free or by changing a prefix using one insertion or deletion. Fill smaller prefix costs first.",approach:"Initialize both empty-prefix edges. For each interior pair use a free match or pay one for a deletion or insertion.",hints:["What cost belongs on the edge representing an empty prefix?"],code:`function solve(a, b) {
    let m = a.length;
    let n = b.length;
    let dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 0; i < m + 1; i++) {
        dp[i][0] = i;
    }
    for (let j = 0; j < n + 1; j++) {
        dp[0][j] = j;
    }
    for (let i = 1; i < m + 1; i++) {
        for (let j = 1; j < n + 1; j++) {
            if (a[i - 1] === b[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }
    return dp[m][n];
}`,pythonCode:`def solve(a, b):
    m = len(a)
    n = len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i-1] == b[j-1]:
                dp[i][j] = dp[i-1][j-1]
            else:
                dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1])
    return dp[m][n]`,englishPseudocode:{javascript:`FUNCTION find the fewest insertions and deletions
    Price the empty-prefix edges with one deletion or insertion per letter
    For each nonempty pair of prefixes:
        If the final letters match, keep the cost from before both letters
        Otherwise add one to the cheaper cost left by deleting or inserting
    Return the cost for the full words`,python:`FUNCTION find the fewest insertions and deletions
    Price the empty-prefix edges with one deletion or insertion per letter
    For each nonempty pair of prefixes:
        If the final letters match, keep the cost from before both letters
        Otherwise add one to the cheaper cost left by deleting or inserting
    Return the cost for the full words`},walkthrough:`1. For target prefixes empty, a, ac, the empty-source row is [0,1,2].
2. Source a yields [1,0,1]: a matches for free, then c can be inserted.
3. Source ab yields [2,1,2]: remove b from ab to keep a, then insert c.
4. Return 2.`,pythonWalkthrough:`1. For target prefixes empty, a, ac, the empty-source row is [0,1,2].
2. Source a yields [1,0,1]: a matches for free, then c can be inserted.
3. Source ab yields [2,1,2]: remove b from ab to keep a, then insert c.
4. Return 2.`,explanation:"Deleting shortens only the source prefix. An insertion supplies a required target letter and therefore leaves a shorter target prefix to explain.",timeComplexity:"O((M + 1) × (N + 1))",spaceComplexity:"O((M + 1) × (N + 1))",variables:{M:"Length of the first word.",N:"Length of the second word."},example:`a = "ab"
b = "ac"
Output = 2`}],t=[{args:["ab","ac"],want:2},{args:["abc",""],want:3},{args:["a","a"],want:0}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
