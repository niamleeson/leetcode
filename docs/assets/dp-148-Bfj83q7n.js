const e='Build the palindrome table and reuse your last-piece rule for every prefix. Return one cut for “aab”.\n\n**Examples**\n\n```text\ntext = "aab"\nOutput = 1\n```\n\n```text\ntext = "abba"\nOutput = 0\n```\n\n```text\ntext = "abc"\nOutput = 2\n```',n=[{title:"Cut a word into the fewest palindromes",intuition:"A valid last palindrome adds one piece to an optimal split of the earlier prefix. A nonempty partition with k pieces needs k minus one cuts.",approach:"Precompute which ranges are palindromes, then use that lookup to minimize the number of pieces for each successive prefix.",hints:["How many boundaries separate a nonempty list of pieces?"],code:`function solve(text) {
    let n = text.length;
    let pal = Array.from({ length: n }, () => Array(n).fill(false));
    for (let size = 1; size < n + 1; size++) {
        for (let lo = 0; lo < (n - size) + 1; lo++) {
            let hi = (lo + size) - 1;
            if (text[lo] === text[hi]) {
                pal[lo][hi] = size <= 2 || pal[lo + 1][hi - 1];
            }
        }
    }
    let pieces = Array(n + 1).fill(0);
    for (let end = 1; end < n + 1; end++) {
        pieces[end] = end;
        for (let lo = 0; lo < end; lo++) {
            if (pal[lo][end - 1]) {
                pieces[end] = Math.min(pieces[end], pieces[lo] + 1);
            }
        }
    }
    return Math.max(0, pieces[n] - 1);
}`,pythonCode:`def solve(text):
    n = len(text)
    pal = [[False] * n for _ in range(n)]
    for size in range(1, n + 1):
        for lo in range(n - size + 1):
            hi = lo + size - 1
            if text[lo] == text[hi]:
                pal[lo][hi] = size <= 2 or pal[lo+1][hi-1]

    pieces = [0] * (n + 1)
    for end in range(1, n + 1):
        pieces[end] = end
        for lo in range(end):
            if pal[lo][end-1]:
                pieces[end] = min(pieces[end], pieces[lo] + 1)
    return max(0, pieces[n] - 1)`,englishPseudocode:{javascript:`FUNCTION find the fewest cuts into palindromes
    Mark each range with matching ends and a palindromic inside, working from shortest to longest
    Give the empty prefix zero pieces
    For each longer prefix:
        Try each palindromic final piece and keep the smallest total piece count
    Return the number of boundaries between the chosen pieces, zero for empty text`,python:`FUNCTION find the fewest cuts into palindromes
    Mark each range with matching ends and a palindromic inside, working from shortest to longest
    Give the empty prefix zero pieces
    For each longer prefix:
        Try each palindromic final piece and keep the smallest total piece count
    Return the number of boundaries between the chosen pieces, zero for empty text`},walkthrough:`1. In aab, all singleton ranges and aa are palindromes. Neither ab nor aab qualifies.
2. Prefix a needs 1 piece. Prefix aa needs 1 piece, since aa itself is valid.
3. For aab only the final b works. Append it to aa to get 2 pieces.
4. One boundary separates aa and b. Return 1.`,pythonWalkthrough:`1. In aab, all singleton ranges and aa are palindromes. Neither ab nor aab qualifies.
2. Prefix a needs 1 piece. Prefix aa needs 1 piece, since aa itself is valid.
3. For aab only the final b works. Append it to aa to get 2 pieces.
4. One boundary separates aa and b. Return 1.`,explanation:"The table counts pieces so that the empty prefix can naturally cost zero. Convert the final piece count to cuts just once at the end.",timeComplexity:"O(N²)",spaceComplexity:"O(N²)",variables:{N:"Number of letters in the word."},example:`text = "aab"
Output = 1`}],t=[{args:["aab"],want:1},{args:["abba"],want:0},{args:["abc"],want:2},{args:[""],want:0}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
