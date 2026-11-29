const e=`Follow the completed table backward to return one sequence of matching letters. For “abc” and “ac”, return “ac”.

When either omission preserves the same length, omit the final letter of the first word.

**Examples**

\`\`\`text
a = "abc"
b = "ac"
Output = "ac"
\`\`\`

\`\`\`text
a = "ab"
b = "ba"
Output = "a"
\`\`\`

\`\`\`text
a = ""
b = "a"
Output = ""
\`\`\``,n=[{title:"Recover a shared subsequence",intuition:"At a matching cell the common final letter can be kept. Otherwise follow a neighbor preserving the largest length. A tie can be resolved consistently upward.",approach:"Build the prefix length table first, then follow a sequence of choices that preserves its full answer.",hints:["During a backward walk, when can an actual letter be collected?"],code:`function solve(a, b) {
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
    let i = m;
    let j = n;
    let letters = [];
    while (i > 0 && j > 0) {
        if (a[i - 1] === b[j - 1]) {
            letters.push(a[i - 1]);
            i -= 1;
            j -= 1;
        } else {
            if (dp[i - 1][j] >= dp[i][j - 1]) {
                i -= 1;
            } else {
                j -= 1;
            }
        }
    }
    letters.reverse();
    return letters.join("");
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

    i = m
    j = n
    letters = []
    while i > 0 and j > 0:
        if a[i-1] == b[j-1]:
            letters.append(a[i-1])
            i -= 1
            j -= 1
        elif dp[i-1][j] >= dp[i][j-1]:
            i -= 1
        else:
            j -= 1
    letters.reverse()
    return "".join(letters)`,englishPseudocode:{javascript:`FUNCTION recover one longest common subsequence
    Start empty prefixes with a common length of zero
    For each nonempty prefix of the first word:
        Compare its last letter with the last letter of each second-word prefix
        On a match, extend the diagonal answer by one
        On a mismatch, keep the better answer from dropping one final letter
    Start at the full-word cell
    Until one prefix is empty:
        On a match, collect the letter and move diagonally back
        Otherwise follow the better neighbor, preferring the upper neighbor on a tie
    Reverse the collected letters and join them into the answer`,python:`FUNCTION recover one longest common subsequence
    Start empty prefixes with a common length of zero
    For each nonempty prefix of the first word:
        Compare its last letter with the last letter of each second-word prefix
        On a match, extend the diagonal answer by one
        On a mismatch, keep the better answer from dropping one final letter
    Start at the full-word cell
    Until one prefix is empty:
        On a match, collect the letter and move diagonally back
        Otherwise follow the better neighbor, preferring the upper neighbor on a tie
    Reverse the collected letters and join them into the answer`},walkthrough:`1. For empty prefixes the first row is [0,0,0].
2. Using a against the prefixes of ac gives [0,1,1].
3. Using ab gives [0,1,1]; b adds no match.
4. Using abc gives [0,1,2]; c extends the earlier a.
5. At abc and ac collect c. Back at ab and a drop b and keep the score 1.
6. At a and a collect a. Reverse c,a and return ac.`,pythonWalkthrough:`1. For empty prefixes the first row is [0,0,0].
2. Using a against the prefixes of ac gives [0,1,1].
3. Using ab gives [0,1,1]; b adds no match.
4. Using abc gives [0,1,2]; c extends the earlier a.
5. At abc and ac collect c. Back at ab and a drop b and keep the score 1.
6. At a and a collect a. Reverse c,a and return ac.`,explanation:"Only a diagonal step on matching letters contributes a letter to the output. Moving up or left simply skips an unused letter.",timeComplexity:"O((M + 1) × (N + 1))",spaceComplexity:"O((M + 1) × (N + 1))",variables:{M:"Length of the first word.",N:"Length of the second word."},example:`a = "abc"
b = "ac"
Output = "ac"`}],t=[{args:["abc","ac"],want:"ac"},{args:["ab","ba"],want:"a"},{args:["","a"],want:""}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
