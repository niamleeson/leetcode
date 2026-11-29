const e='Given a short word, list its nonempty prefixes that read the same forwards and backwards. Return shorter pieces first.\n\n**Examples**\n\n```text\nword = "aab"\nOutput = ["a", "aa"]\n```\n\n```text\nword = "aba"\nOutput = ["a", "aba"]\n```',a=[{title:"Pick a palindromic first piece",intuition:"Every first piece must begin at the current start. Its ending may move while the palindrome condition remains the rule for acceptance.",approach:"Try every nonempty prefix and compare it with its reversal.",hints:["What character must every candidate begin with?"],code:`function solve(word) {
    const pieces = [];
    for (let end = 1; end <= word.length; end++) {
        const piece = word.slice(0, end);
        if (piece === [...piece].reverse().join("")) pieces.push(piece);
    }
    return pieces;
}`,pythonCode:`def solve(word):
    pieces = []
    for end in range(1, len(word) + 1):
        piece = word[:end]
        if piece == piece[::-1]:
            pieces.append(piece)
    return pieces`,englishPseudocode:{javascript:`FUNCTION pick a palindromic first piece
    Grow the first piece by one letter at a time
        If the piece equals its reverse, save it
    Return the saved pieces`,python:`FUNCTION pick a palindromic first piece
    Grow the first piece by one letter at a time
        If the piece equals its reverse, save it
    Return the saved pieces`},walkthrough:`For "aab", the prefixes are "a", "aa", and "aab".
The first two equal their reversals.
The last reverses to "baa".
Return ["a","aa"].`,pythonWalkthrough:`For "aab", the prefixes are "a", "aa", and "aab".
The first two equal their reversals.
The last reverses to "baa".
Return ["a","aa"].`,explanation:"After picking a prefix, partition only the suffix that follows that piece.",timeComplexity:"O(N²)",spaceComplexity:"O(N²)",variables:{N:"word length, including space for copied output pieces"},example:`word = "aab"
Output = ["a", "aa"]`}],t=[{args:["aab"],want:["a","aa"]},{args:["aba"],want:["a","aba"]}],n={descriptionMarkdown:e,solutions:a,cases:t};export{t as cases,n as default,e as descriptionMarkdown,a as solutions};
