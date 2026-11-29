const e=`Fill the counts for every pair of prefixes. First set the count for an empty target, then try “bab” with target “ba”.

**Examples**

\`\`\`text
source = "bab"
target = "ba"
Output = 1
\`\`\`

\`\`\`text
source = "aaa"
target = "aa"
Output = 3
\`\`\`

\`\`\`text
source = "abc"
target = ""
Output = 1
\`\`\``,t=[{title:"Count target subsequences",intuition:"The skip and use branches repeatedly ask for counts of the same two prefixes. A table lets each pair be solved once.",approach:"Count by prefix pairs and reuse the previous row when deciding whether to select the newest source letter.",hints:["How many ways can any prefix form an empty target?"],code:`function solve(source, target) {
    let m = source.length;
    let n = target.length;
    let dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 0; i < m + 1; i++) {
        dp[i][0] = 1;
    }
    for (let i = 1; i < m + 1; i++) {
        for (let j = 1; j < n + 1; j++) {
            dp[i][j] = dp[i - 1][j];
            if (source[i - 1] === target[j - 1]) {
                dp[i][j] += dp[i - 1][j - 1];
            }
        }
    }
    return dp[m][n];
}`,pythonCode:`def solve(source, target):
    m = len(source)
    n = len(target)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = 1
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            dp[i][j] = dp[i-1][j]
            if source[i-1] == target[j-1]:
                dp[i][j] += dp[i-1][j-1]
    return dp[m][n]`,englishPseudocode:{javascript:`FUNCTION count ways to select the target from the source
    Give each source prefix one way to make an empty target
    For each new source letter and nonempty target prefix:
        Keep all ways that skip this source position
        If it matches the final target letter, add the ways to form the preceding target prefix
    Return the count for both full words`,python:`FUNCTION count ways to select the target from the source
    Give each source prefix one way to make an empty target
    For each new source letter and nonempty target prefix:
        Keep all ways that skip this source position
        If it matches the final target letter, add the ways to form the preceding target prefix
    Return the count for both full words`},walkthrough:`1. For target prefixes empty, b, ba the initial row is [1,0,0].
2. After the first b the row is [1,1,0].
3. After a it is [1,1,1].
4. After the last b it is [1,2,1]. The extra b cannot finish ba.
5. Return 1.`,pythonWalkthrough:`1. For target prefixes empty, b, ba the initial row is [1,0,0].
2. After the first b the row is [1,1,0].
3. After a it is [1,1,1].
4. After the last b it is [1,2,1]. The extra b cannot finish ba.
5. Return 1.`,explanation:"Using the prior row for both alternatives prevents the same source position from matching more than one target position.",timeComplexity:"O((M + 1) × (N + 1))",spaceComplexity:"O((M + 1) × (N + 1))",variables:{M:"Length of the source word.",N:"Length of the target word."},example:`source = "bab"
target = "ba"
Output = 1`}],n=[{args:["bab","ba"],want:1},{args:["aaa","aa"],want:3},{args:["abc",""],want:1}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
