const e=`Allow matches, inserts, deletes and replacements throughout the table. Convert “ab” to “ac” in one edit.

**Examples**

\`\`\`text
a = "ab"
b = "ac"
Output = 1
\`\`\`

\`\`\`text
a = "kit"
b = "sit"
Output = 1
\`\`\`

\`\`\`text
a = ""
b = "abc"
Output = 3
\`\`\``,n=[{title:"Edit distance",intuition:"The final mismatching letters can be handled by deleting, inserting, or replacing. Compare the three smaller subproblems using the same table edges.",approach:"Use a complete edit table. On a mismatch compare deletion, insertion and replacement, each with its own shorter prefixes.",hints:["A free match and a replacement both use the preceding diagonal cell."],code:`function solve(a, b) {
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
                dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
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
                dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])
    return dp[m][n]`,englishPseudocode:{javascript:`FUNCTION find the edit distance
    Price the empty-prefix edges with one deletion or insertion per letter
    For each nonempty pair of prefixes:
        If the final letters match, keep the cost from before both letters
        Otherwise add one to the cheapest base for deletion, insertion, or replacement
    Return the full-word cost`,python:`FUNCTION find the edit distance
    Price the empty-prefix edges with one deletion or insertion per letter
    For each nonempty pair of prefixes:
        If the final letters match, keep the cost from before both letters
        Otherwise add one to the cheapest base for deletion, insertion, or replacement
    Return the full-word cost`},walkthrough:`1. For empty source and target prefixes empty, a, ac, use [0,1,2].
2. For source a the row becomes [1,0,1].
3. For ab the row becomes [2,1,1]. The final mismatch replaces b with c after the matched a.
4. Return 1.`,pythonWalkthrough:`1. For empty source and target prefixes empty, a, ac, use [0,1,2].
2. For source a the row becomes [1,0,1].
3. For ab the row becomes [2,1,1]. The final mismatch replaces b with c after the matched a.
4. Return 1.`,explanation:"The diagonal carries the prior work before both final characters. It costs nothing when they match and one when replacing a character is chosen.",timeComplexity:"O((M + 1) × (N + 1))",spaceComplexity:"O((M + 1) × (N + 1))",variables:{M:"Length of the first word.",N:"Length of the second word."},example:`a = "ab"
b = "ac"
Output = 1`}],t=[{args:["ab","ac"],want:1},{args:["kit","sit"],want:1},{args:["","abc"],want:3}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
