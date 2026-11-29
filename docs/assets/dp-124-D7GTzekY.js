const e=`Go back to the common subsequence in “abc” and “ac”. Count deletions from both words needed to leave the longest shared sequence.

**Examples**

\`\`\`text
a = "abc"
b = "ac"
Output = 1
\`\`\`

\`\`\`text
a = "a"
b = "b"
Output = 2
\`\`\`

\`\`\`text
a = ""
b = "ab"
Output = 2
\`\`\``,n=[{title:"Delete letters from both words",intuition:"The remaining words after deletion must form a common subsequence. Keeping the longest such subsequence minimizes how many letters get deleted.",approach:"Compute the longest shared subsequence length, then count the unused letters from each word.",hints:["How many letters from each word survive in the sequence both can keep?"],code:`function solve(a, b) {
    let m = a.length;
    let n = b.length;
    let dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 1; i < m + 1; i++) {
        for (let j = 1; j < n + 1; j++) {
            if (a[i - 1] === b[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
            } else {
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }
    let keep = dp[m][n];
    return (m - keep) + (n - keep);
}`,pythonCode:`def solve(a, b):
    m = len(a)
    n = len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i-1] == b[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])

    keep = dp[m][n]
    return (m - keep) + (n - keep)`,englishPseudocode:{javascript:`FUNCTION count deletions needed to leave the same word
    Start empty prefixes with a common length of zero
    For each nonempty prefix of the first word:
        Compare its last letter with the last letter of each second-word prefix
        On a match, extend the diagonal answer by one
        On a mismatch, keep the better answer from dropping one final letter
    Keep that longest shared length in each word
    Return the number of unused letters across both words`,python:`FUNCTION count deletions needed to leave the same word
    Start empty prefixes with a common length of zero
    For each nonempty prefix of the first word:
        Compare its last letter with the last letter of each second-word prefix
        On a match, extend the diagonal answer by one
        On a mismatch, keep the better answer from dropping one final letter
    Keep that longest shared length in each word
    Return the number of unused letters across both words`},walkthrough:`1. For empty prefixes the first row is [0,0,0].
2. Using a against the prefixes of ac gives [0,1,1].
3. Using ab gives [0,1,1]; b adds no match.
4. Using abc gives [0,1,2]; c extends the earlier a.
5. Keep 2 matched letters in each word. Delete 1 from abc and 0 from ac.
6. Return 1.`,pythonWalkthrough:`1. For empty prefixes the first row is [0,0,0].
2. Using a against the prefixes of ac gives [0,1,1].
3. Using ab gives [0,1,1]; b adds no match.
4. Using abc gives [0,1,2]; c extends the earlier a.
5. Keep 2 matched letters in each word. Delete 1 from abc and 0 from ac.
6. Return 1.`,explanation:"Deleting letters preserves order. Every word that can remain in both inputs is a common subsequence, so retaining the longest one minimizes deletions.",timeComplexity:"O((M + 1) × (N + 1))",spaceComplexity:"O((M + 1) × (N + 1))",variables:{M:"Length of the first word.",N:"Length of the second word."},example:`a = "abc"
b = "ac"
Output = 1`}],t=[{args:["abc","ac"],want:1},{args:["a","b"],want:2},{args:["","ab"],want:2}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
