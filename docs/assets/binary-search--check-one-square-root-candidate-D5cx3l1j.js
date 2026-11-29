const e=`Given nonnegative integers x and guess, decide whether the square of guess fits within x.

**Examples**

\`\`\`text
x = 15
guess = 3
Output = true
\`\`\`

\`\`\`text
x = 15
guess = 4
Output = false
\`\`\``,s=[{title:"Check one square-root candidate",intuition:"As the nonnegative side grows, square area never decreases.",approach:"Compare the square of the proposed side with the allowed area.",hints:["Picture a square with the guessed side length."],code:`function solve(x, guess) {
    return guess * guess <= x;
}`,pythonCode:`def solve(x, guess):
    return guess * guess <= x`,englishPseudocode:{javascript:`FUNCTION test a possible integer square root
    Find the area of a square whose side is the guess
    Return whether its area fits within the limit`,python:`FUNCTION test a possible integer square root
    Find the area of a square whose side is the guess
    Return whether its area fits within the limit`},walkthrough:`1. With x = 15 and guess = 3, the square covers 9.
2. Nine fits inside 15. Return true.`,pythonWalkthrough:`1. With x = 15 and guess = 3, the square covers 9.
2. Nine fits inside 15. Return true.`,explanation:"A passing guess may still be smaller than the greatest possible whole-number side.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`x = 15
guess = 3
Output = true`}],t=[{args:[15,3],want:!0},{args:[15,4],want:!1}],n={descriptionMarkdown:e,solutions:s,cases:t};export{t as cases,n as default,e as descriptionMarkdown,s as solutions};
