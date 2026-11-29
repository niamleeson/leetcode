const e='Apply those end choices to all ranges, shortest first. For “abca”, return three.\n\n**Examples**\n\n```text\ntext = "abca"\nOutput = 3\n```\n\n```text\ntext = "aa"\nOutput = 2\n```\n\n```text\ntext = ""\nOutput = 0\n```',n=[{title:"Longest palindromic subsequence",intuition:"The two end choices require only shorter ranges. Initial zero entries below the diagonal represent the empty inside of adjacent equal letters.",approach:"Give singleton ranges length one, then build larger intervals from the equal-end and different-end choices.",hints:["In what order will both drop-an-end answers be ready?"],code:`function solve(text) {
    let n = text.length;
    if (n === 0) {
        return 0;
    }
    let dp = Array.from({ length: n }, () => Array(n).fill(0));
    for (let i = 0; i < n; i++) {
        dp[i][i] = 1;
    }
    for (let size = 2; size < n + 1; size++) {
        for (let lo = 0; lo < (n - size) + 1; lo++) {
            let hi = (lo + size) - 1;
            if (text[lo] === text[hi]) {
                dp[lo][hi] = dp[lo + 1][hi - 1] + 2;
            } else {
                dp[lo][hi] = Math.max(dp[lo + 1][hi], dp[lo][hi - 1]);
            }
        }
    }
    return dp[0].at(-1);
}`,pythonCode:`def solve(text):
    n = len(text)
    if n == 0:
        return 0
    dp = [[0] * n for _ in range(n)]
    for i in range(n):
        dp[i][i] = 1
    for size in range(2, n + 1):
        for lo in range(n - size + 1):
            hi = lo + size - 1
            if text[lo] == text[hi]:
                dp[lo][hi] = dp[lo+1][hi-1] + 2
            else:
                dp[lo][hi] = max(dp[lo+1][hi], dp[lo][hi-1])
    return dp[0][-1]`,englishPseudocode:{javascript:`FUNCTION find the longest palindromic subsequence
    Return zero for an empty word
    Give each singleton a length of one
    Visit longer ranges in increasing size:
        When the ends match, add both to the best inner length
        When they differ, keep the better length after dropping one end
    Return the full range’s best length`,python:`FUNCTION find the longest palindromic subsequence
    Return zero for an empty word
    Give each singleton a length of one
    Visit longer ranges in increasing size:
        When the ends match, add both to the best inner length
        When they differ, keep the better length after dropping one end
    Return the full range’s best length`},walkthrough:`1. For abca all singleton lengths are 1.
2. The pairs ab, bc and ca each have best length 1.
3. The length-three ranges abc and bca also have length 1.
4. For abca both a endpoints match, so add 2 to the inner length 1. Return 3.`,pythonWalkthrough:`1. For abca all singleton lengths are 1.
2. The pairs ab, bc and ca each have best length 1.
3. The length-three ranges abc and bca also have length 1.
4. For abca both a endpoints match, so add 2 to the inner length 1. Return 3.`,explanation:"A range containing two equal neighbors has an empty inside with length zero. Adding both endpoints gives its correct length of two.",timeComplexity:"O(N²)",spaceComplexity:"O(N²)",variables:{N:"Number of letters in the word."},example:`text = "abca"
Output = 3`}],t=[{args:["abca"],want:3},{args:["aa"],want:2},{args:[""],want:0}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
