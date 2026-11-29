const e=`You are told that “bb” is a palindrome. Check only the new outside letters to decide whether “abba” and “abbc” are palindromes.

inside says whether the substring strictly between the two outside letters is a palindrome.

**Examples**

\`\`\`text
piece = "abba"
inside = true
Output = true
\`\`\`

\`\`\`text
piece = "abbc"
inside = true
Output = false
\`\`\`

\`\`\`text
piece = "abca"
inside = false
Output = false
\`\`\``,n=[{title:"Grow around a known inside",intuition:"A longer palindrome encloses a palindrome and adds the same letter at both ends. The supplied inside result avoids rechecking the middle.",approach:"Use the provided answer for the inside and check only the new pair of outer characters.",hints:["What can you reuse from the already-checked inside?"],code:`function solve(piece, inside) {
    if (piece.length < 2) {
        return true;
    }
    return inside && piece[0] === piece.at(-1);
}`,pythonCode:`def solve(piece, inside):
    if len(piece) < 2:
        return True
    return inside and piece[0] == piece[-1]`,englishPseudocode:{javascript:`FUNCTION grow a palindrome around a known inside
    Accept a piece shorter than two letters
    Otherwise require both a palindromic inside and matching new endpoints
    Return whether both conditions hold`,python:`FUNCTION grow a palindrome around a known inside
    Accept a piece shorter than two letters
    Otherwise require both a palindromic inside and matching new endpoints
    Return whether both conditions hold`},walkthrough:`1. The inside bb of abba is already known to be palindromic.
2. The left and right added letters are both a.
3. Return true.`,pythonWalkthrough:`1. The inside bb of abba is already known to be palindromic.
2. The left and right added letters are both a.
3. Return true.`,explanation:"Both parts are necessary: matching ends cannot repair a non-palindromic interior, and a valid interior cannot repair different ends.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`piece = "abba"
inside = true
Output = true`}],t=[{args:["abba",!0],want:!0},{args:["abbc",!0],want:!1},{args:["abca",!1],want:!1}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
