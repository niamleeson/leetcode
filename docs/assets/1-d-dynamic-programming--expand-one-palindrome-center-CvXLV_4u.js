const n=`Given a string and valid center indices left and right (equal or adjacent), return the number of nonempty palindromes found by expanding that center.

**Examples**

\`\`\`text
s = "aba"
left = 1
right = 1
Output = 2
\`\`\`

\`\`\`text
s = "abba"
left = 1
right = 2
Output = 2
\`\`\`

\`\`\`text
s = "ab"
left = 0
right = 1
Output = 0
\`\`\``,e=[{title:"Expand one palindrome center",intuition:"Each successful expansion adds a new palindrome with the same center.",approach:"While both ends exist and hold matching letters. Return how many matching ranges were found.",hints:["For an even-length palindrome start between its two middle letters."],code:`function solve(s, left, right) {
    let count = 0;
    while (left >= 0 && right < s.length && s[left] === s[right]) {
        count++;
        left--;
        right++;
    }
    return count;
}`,pythonCode:`def solve(s, left, right):
    count = 0
    while left >= 0 and right < len(s) and s[left] == s[right]:
        count += 1
        left -= 1
        right += 1
    return count`,englishPseudocode:{javascript:`FUNCTION Expand one palindrome center
    While both ends exist and hold matching letters:
        Count the current palindrome.
        Widen both ends by one letter.
    Return how many matching ranges were found.`,python:`FUNCTION Expand one palindrome center
    While both ends exist and hold matching letters:
        Count the current palindrome.
        Widen both ends by one letter.
    Return how many matching ranges were found.`},walkthrough:`Center 1 in "aba" matches b.
Expanding reaches a on each side, making aba.
Both ends then leave the string. Return two.`,pythonWalkthrough:`Center 1 in "aba" matches b.
Expanding reaches a on each side, making aba.
Both ends then leave the string. Return two.`,explanation:"Every palindrome has exactly one center and length, so expansion can count each occurrence once.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of letters."},example:`s = "aba"
left = 1
right = 1
Output = 2`}],t=[{args:["aba",1,1],want:2},{args:["abba",1,2],want:2},{args:["ab",0,1],want:0}],a={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,a as default,n as descriptionMarkdown,e as solutions};
