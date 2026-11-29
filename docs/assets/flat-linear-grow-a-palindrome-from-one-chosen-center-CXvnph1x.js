const e=`A nonempty lowercase ASCII word has a chosen center: left and right are the same valid index or two adjacent valid indices. Return the longest palindrome centered there. An unequal adjacent center gives an empty result.

**Examples**

\`\`\`text
word = "abba"
left = 1
right = 2
Output = "abba"
\`\`\`

\`\`\`text
word = "ab"
left = 0
right = 1
Output = ""
\`\`\``,t=[{args:["abba",1,2],want:"abba"},{args:["ab",0,1],want:""}],n=[{title:"Grow a palindrome from one chosen center",intuition:"An extra mirrored pair extends a palindrome exactly when both letters exist and agree.",approach:"Keep the two center positions as the next pair to test. While both positions exist and agree. Return the letters strictly between the two stopping positions.",hints:["Which boundaries remain inside the last successful pair after the pointers stop?"],code:`function solve(word, left, right) {
    while (((left >= 0) && (right < word.length) && (word[left] === word[right]))) {
        left -= 1;
        right += 1;
    }
    return word.slice((left + 1), right);
}`,pythonCode:`def solve(word, left, right):
    while left >= 0 and right < len(word) and word[left] == word[right]:
        left -= 1
        right += 1
    return word[left + 1:right]`,englishPseudocode:{javascript:`FUNCTION grow a palindrome from one chosen center
    Keep the two center positions as the next pair to test
    While both positions exist and agree:
        Include them and move outward
    Return the letters strictly between the two stopping positions`,python:`FUNCTION grow a palindrome from one chosen center
    Keep the two center positions as the next pair to test
    While both positions exist and agree:
        Include them and move outward
    Return the letters strictly between the two stopping positions`},walkthrough:`1. For abba choose positions 1 and 2. The two b letters match; step out to 0 and 3.
2. The two a letters match; step out to -1 and 4. The word ends on both sides.
3. The last accepted slice is the entire word. Return abba.`,pythonWalkthrough:`1. For abba choose positions 1 and 2. The two b letters match; step out to 0 and 3.
2. The two a letters match; step out to -1 and 4. The word ends on both sides.
3. The last accepted slice is the entire word. Return abba.`,explanation:"After each expansion the interior is a palindrome. Unequal stopping letters cannot be included at this center.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of letters; space includes the returned text"},example:`word = "abba"
left = 1
right = 2
Output = "abba"`}],o={descriptionMarkdown:e,cases:t,solutions:n};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
