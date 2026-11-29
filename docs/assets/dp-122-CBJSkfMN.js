const e=`Compare contiguous endings for “ab” and “ax”. When the last letters differ, decide the length of the common stretch ending at both letters.

a and b are the two final letters; diagonal is the contiguous match ending immediately before both.

**Examples**

\`\`\`text
a = "b"
b = "x"
diagonal = 1
Output = 0
\`\`\`

\`\`\`text
a = "b"
b = "b"
diagonal = 1
Output = 2
\`\`\``,n=[{title:"Require neighboring matches",intuition:"A common contiguous stretch that must end at both final positions stops immediately on a mismatch. On a match, only the two preceding positions can extend it.",approach:"Check whether the final letters match. A match extends the preceding diagonal run and a mismatch clears it.",hints:["Can a contiguous match ending at both final letters survive when they differ?"],code:`function solve(a, b, diagonal) {
    if (a === b) {
        return diagonal + 1;
    }
    return 0;
}`,pythonCode:`def solve(a, b, diagonal):
    if a == b:
        return diagonal + 1
    return 0`,englishPseudocode:{javascript:`FUNCTION find the common contiguous length ending at two supplied letters
    If the letters match, extend the preceding diagonal stretch by one
    Otherwise return zero because a contiguous ending cannot skip either letter`,python:`FUNCTION find the common contiguous length ending at two supplied letters
    If the letters match, extend the preceding diagonal stretch by one
    Otherwise return zero because a contiguous ending cannot skip either letter`},walkthrough:`1. The preceding a letters matched in ab and ax, giving diagonal length 1.
2. The final b and x differ. No nonempty common stretch ends at both.
3. Return 0.`,pythonWalkthrough:`1. The preceding a letters matched in ab and ax, giving diagonal length 1.
2. The final b and x differ. No nonempty common stretch ends at both.
3. Return 0.`,explanation:"Allowing a mismatch to inherit an earlier run would skip a character and silently change the task into a subsequence problem.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = "b"
b = "x"
diagonal = 1
Output = 0`}],t=[{args:["b","x",1],want:0},{args:["b","b",1],want:2}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
