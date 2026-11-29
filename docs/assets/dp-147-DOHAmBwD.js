const e=`A supplied table marks the palindromic ranges of “aab”. Given the minimum piece counts for shorter prefixes, choose a final piece to minimize the total.

pal is a supplied square true/false table of palindromic ranges. pieces[k] is the minimum for the first k letters, for k from zero through the last shorter prefix. Return [last piece start, total pieces].

**Examples**

\`\`\`text
pal = [[true, true, false], [false, true, false], [false, false, true]]
pieces = [0, 1, 1]
Output = [2, 2]
\`\`\`

\`\`\`text
pal = [[true, true], [false, true]]
pieces = [0, 1]
Output = [0, 1]
\`\`\`

\`\`\`text
pal = []
pieces = [0]
Output = [0, 0]
\`\`\``,t=[{title:"Choose the final palindrome",intuition:"Each valid final piece leaves a shorter prefix with a known minimum. Return the final piece’s starting index and the total number of pieces; use the earliest start on a tie.",approach:"Try every start of the supplied final palindrome and look up the earlier prefix’s piece count.",hints:["A candidate final piece fixes exactly one prefix that still needs to be split."],code:`function solve(pal, pieces) {
    let n = pal.length;
    if (n === 0) {
        return [0, 0];
    }
    let best = n + 1;
    let start = 0;
    for (let lo = 0; lo < n; lo++) {
        if (pal[lo][n - 1] && pieces[lo] + 1 < best) {
            best = pieces[lo] + 1;
            start = lo;
        }
    }
    return [start, best];
}`,pythonCode:`def solve(pal, pieces):
    n = len(pal)
    if n == 0:
        return [0, 0]
    best = n + 1
    start = 0
    for lo in range(n):
        if pal[lo][n-1] and pieces[lo] + 1 < best:
            best = pieces[lo] + 1
            start = lo
    return [start, best]`,englishPseudocode:{javascript:`FUNCTION choose a palindromic final piece
    For the empty text return zero pieces at boundary zero
    Try each start of the final piece:
        If it is palindromic, add one to the saved minimum for the preceding prefix
        Keep the starting boundary with the fewest total pieces
    Return the boundary and piece count`,python:`FUNCTION choose a palindromic final piece
    For the empty text return zero pieces at boundary zero
    Try each start of the final piece:
        If it is palindromic, add one to the saved minimum for the preceding prefix
        Keep the starting boundary with the fewest total pieces
    Return the boundary and piece count`},walkthrough:`1. The supplied table for aab marks a, a, aa and b palindromic.
2. At start 0 the suffix aab fails. At start 1 the suffix ab fails.
3. At start 2 the suffix b works. The prefix aa needs 1 piece, so the total is 2.
4. Return [2,2].`,pythonWalkthrough:`1. The supplied table for aab marks a, a, aa and b palindromic.
2. At start 0 the suffix aab fails. At start 1 the suffix ab fails.
3. At start 2 the suffix b works. The prefix aa needs 1 piece, so the total is 2.
4. Return [2,2].`,explanation:"Once the last boundary is fixed, the earlier split is independent of the final palindrome. The cheapest earlier prefix gives the best split for that boundary.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of letters in the word."},example:`pal = [[true, true, false], [false, true, false], [false, false, true]]
pieces = [0, 1, 1]
Output = [2, 2]`}],a=[{args:[[[!0,!0,!1],[!1,!0,!1],[!1,!1,!0]],[0,1,1]],want:[2,2]},{args:[[[!0,!0],[!1,!0]],[0,1]],want:[0,1]},{args:[[],[0]],want:[0,0]}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
