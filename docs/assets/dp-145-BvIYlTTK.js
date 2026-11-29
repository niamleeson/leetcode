const e=`When “abca” has matching outer letters, use the best palindromic subsequence inside. When “abc” has different ends, compare dropping either end.

The range has at least two letters. Supply both endpoints, the best inner length, and the best lengths after dropping the left and right endpoints.

**Examples**

\`\`\`text
left = "a"
right = "a"
inner = 1
dropLeft = 1
dropRight = 1
Output = 3
\`\`\`

\`\`\`text
left = "a"
right = "c"
inner = 1
dropLeft = 1
dropRight = 1
Output = 1
\`\`\`

\`\`\`text
left = "a"
right = "b"
inner = 2
dropLeft = 3
dropRight = 2
Output = 3
\`\`\``,n=[{title:"Drop one end",intuition:"For a range of at least two letters, equal endpoints can surround an optimal interior subsequence. With different endpoints, a palindrome must omit at least one.",approach:"Check which case the endpoints create. Use the supplied inner or omission lengths accordingly.",hints:["Can both unequal endpoints survive in the same palindrome as its first and last letter?"],code:`function solve(left, right, inner, dropLeft, dropRight) {
    if (left === right) {
        return inner + 2;
    }
    return Math.max(dropLeft, dropRight);
}`,pythonCode:`def solve(left, right, inner, dropLeft, dropRight):
    if left == right:
        return inner + 2
    return max(dropLeft, dropRight)`,englishPseudocode:{javascript:`FUNCTION fill the palindromic subsequence length for one range
    If the endpoints match, surround the best inner palindrome with those two letters
    Otherwise compare dropping the left end and dropping the right end
    Return the larger remaining length`,python:`FUNCTION fill the palindromic subsequence length for one range
    If the endpoints match, surround the best inner palindrome with those two letters
    Otherwise compare dropping the left end and dropping the right end
    Return the larger remaining length`},walkthrough:`1. For abca, the endpoints are a and a.
2. The best subsequence of the inside bc has length 1.
3. Keep both endpoints around one interior letter. Return 3.`,pythonWalkthrough:`1. For abca, the endpoints are a and a.
2. The best subsequence of the inside bc has length 1.
3. Keep both endpoints around one interior letter. Return 3.`,explanation:"Unlike a contiguous palindrome check, a subsequence can recover from a mismatch by omitting either end and preserving the better interior selection.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = "a"
right = "a"
inner = 1
dropLeft = 1
dropRight = 1
Output = 3`}],t=[{args:["a","a",1,1,1],want:3},{args:["a","c",1,1,1],want:1},{args:["a","b",2,3,2],want:3}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
