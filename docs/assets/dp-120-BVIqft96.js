const e=`Apply the matching and skipping rules across a table for “abc” and “ac”. Return the shared subsequence length.

**Examples**

\`\`\`text
a = "abc"
b = "ac"
Output = 2
\`\`\`

\`\`\`text
a = "ab"
b = "ba"
Output = 1
\`\`\`

\`\`\`text
a = ""
b = "ac"
Output = 0
\`\`\``,n=[{title:"Longest common subsequence",intuition:"A table cell summarizes the longest shared subsequence of one pair of prefixes. Any needed shorter-prefix answer lies above, to the left, or diagonally above-left.",approach:"Fill a prefix table with zero edges, applying diagonal extension on matches and comparing omissions on mismatches.",hints:["At a match, which entry was solved before either final letter was added?"],code:`function solve(a, b) {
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
    return dp[m][n];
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
    return dp[m][n]`,englishPseudocode:{javascript:`FUNCTION find the longest common subsequence length
    Start empty prefixes with a common length of zero
    For each nonempty prefix of the first word:
        Compare its last letter with the last letter of each second-word prefix
        On a match, extend the diagonal answer by one
        On a mismatch, keep the better answer from dropping one final letter
    Return the length for the two full words`,python:`FUNCTION find the longest common subsequence length
    Start empty prefixes with a common length of zero
    For each nonempty prefix of the first word:
        Compare its last letter with the last letter of each second-word prefix
        On a match, extend the diagonal answer by one
        On a mismatch, keep the better answer from dropping one final letter
    Return the length for the two full words`},walkthrough:`1. For empty prefixes the first row is [0,0,0].
2. Using a against the prefixes of ac gives [0,1,1].
3. Using ab gives [0,1,1]; b adds no match.
4. Using abc gives [0,1,2]; c extends the earlier a.
5. Return the bottom-right value 2.`,pythonWalkthrough:`1. For empty prefixes the first row is [0,0,0].
2. Using a against the prefixes of ac gives [0,1,1].
3. Using ab gives [0,1,1]; b adds no match.
4. Using abc gives [0,1,2]; c extends the earlier a.
5. Return the bottom-right value 2.`,explanation:"Each decision shrinks at least one prefix. Because its dependency comes earlier in the table, no repeated search is necessary.",timeComplexity:"O((M + 1) × (N + 1))",spaceComplexity:"O((M + 1) × (N + 1))",variables:{M:"Length of the first word.",N:"Length of the second word."},example:`a = "abc"
b = "ac"
Output = 2`}],t=[{args:["abc","ac"],want:2},{args:["ab","ba"],want:1},{args:["","ac"],want:0}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
