const e=`Keep the longest contiguous match ending at each pair of positions, then the longest anywhere. For “abc” and “axbc”, return “bc”.

Return one longest common contiguous substring, keeping the first strictly better ending when ties occur.

**Examples**

\`\`\`text
a = "abc"
b = "axbc"
Output = "bc"
\`\`\`

\`\`\`text
a = "x"
b = "y"
Output = ""
\`\`\`

\`\`\`text
a = "aaa"
b = "ba"
Output = "a"
\`\`\``,n=[{title:"Longest common substring",intuition:"Each cell is a contiguous match ending at those exact positions. Remember the end of the longest match anywhere so it can be returned as a substring.",approach:"Store ending lengths at pairs of positions and record the exclusive end of every new longest run in the first word.",hints:["Where must the previous matching characters have been for the match to remain contiguous?"],code:`function solve(a, b) {
    let m = a.length;
    let n = b.length;
    let dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    let best = 0;
    let end = 0;
    for (let i = 1; i < m + 1; i++) {
        for (let j = 1; j < n + 1; j++) {
            if (a[i - 1] === b[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
                if (dp[i][j] > best) {
                    best = dp[i][j];
                    end = i;
                }
            }
        }
    }
    return a.slice(end - best, end);
}`,pythonCode:`def solve(a, b):
    m = len(a)
    n = len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    best = 0
    end = 0
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i-1] == b[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1
                if dp[i][j] > best:
                    best = dp[i][j]
                    end = i
    return a[end-best:end]`,englishPseudocode:{javascript:`FUNCTION find a longest common substring
    Start every match length at zero
    For each pair of ending positions:
        If the letters match, extend the match at the previous pair of positions
        Whenever that match sets a record, save its length and end position
    Return the slice covering the longest recorded match`,python:`FUNCTION find a longest common substring
    Start every match length at zero
    For each pair of ending positions:
        If the letters match, extend the match at the previous pair of positions
        Whenever that match sets a record, save its length and end position
    Return the slice covering the longest recorded match`},walkthrough:`1. Against axbc, the row for a has ending lengths [1,0,0,0]. Save a.
2. The row for b is [0,0,1,0]. A match begins at b but its length only ties the record.
3. The row for c is [0,0,0,2]. The final c extends b to length 2.
4. Return the last two letters of abc, namely bc.`,pythonWalkthrough:`1. Against axbc, the row for a has ending lengths [1,0,0,0]. Save a.
2. The row for b is [0,0,1,0]. A match begins at b but its length only ties the record.
3. The row for c is [0,0,0,2]. The final c extends b to length 2.
4. Return the last two letters of abc, namely bc.`,explanation:"The best run can end anywhere, so a bottom-right value alone does not identify the answer. Its saved end and length locate the winning substring.",timeComplexity:"O(M × N)",spaceComplexity:"O(M × N)",variables:{M:"Length of the first word.",N:"Length of the second word."},example:`a = "abc"
b = "axbc"
Output = "bc"`}],t=[{args:["abc","axbc"],want:"bc"},{args:["x","y"],want:""},{args:["aaa","ba"],want:"a"}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
