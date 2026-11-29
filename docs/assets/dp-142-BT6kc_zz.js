const e=`Determine which of “a”, “aa”, and “ab” read the same in both directions.

The piece has length at most two.

**Examples**

\`\`\`text
piece = "ab"
Output = false
\`\`\`

\`\`\`text
piece = "a"
Output = true
\`\`\`

\`\`\`text
piece = "aa"
Output = true
\`\`\``,t=[{title:"Check a one-letter or two-letter range",intuition:"For a piece containing one or two letters, the only possible mismatch is between its two outer letters.",approach:"Use the length to distinguish a singleton from a pair. Only a pair needs a comparison.",hints:["For a pair, which two positions must match?"],code:`function solve(piece) {
    if (piece.length <= 1) {
        return true;
    }
    return piece[0] === piece[1];
}`,pythonCode:`def solve(piece):
    if len(piece) <= 1:
        return True
    return piece[0] == piece[1]`,englishPseudocode:{javascript:`FUNCTION check a piece with at most two letters
    Accept a singleton or empty piece
    For a pair, accept it exactly when the letters match`,python:`FUNCTION check a piece with at most two letters
    Accept a singleton or empty piece
    For a pair, accept it exactly when the letters match`},walkthrough:`1. For ab there are two letters.
2. Compare a against b. They differ.
3. Return false.`,pythonWalkthrough:`1. For ab there are two letters.
2. Compare a against b. They differ.
3. Return false.`,explanation:"These base ranges have no interior letters left to inspect, which lets larger palindrome checks stop.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`piece = "ab"
Output = false`}],n=[{args:["ab"],want:!1},{args:["a"],want:!0},{args:["aa"],want:!0}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
