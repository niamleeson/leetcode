const t=`A parser has read a nonnegative decimal repeat count so far. Given its value and one new digit from 0 through 9, return the count after appending the digit on the right.

**Examples**

\`\`\`text
count = 1
digit = 2
Output = 12
\`\`\`

\`\`\`text
count = 0
digit = 3
Output = 3
\`\`\`

\`\`\`text
count = 12
digit = 0
Output = 120
\`\`\``,e=[{title:"Read one more repetition digit",intuition:"Reading one more digit multiplies the old place values by ten.",approach:"Shift the existing number one place and add the incoming digit.",hints:["Appending 2 to 1 must produce 12 rather than 3."],code:`function solve(count, digit) {
    return (10 * count) + digit;
}`,pythonCode:`def solve(count, digit):
    return 10*count+digit`,englishPseudocode:{javascript:`FUNCTION extend a repeat count
    Move previously read digits one decimal place to the left
    Add the new units digit
    Return the extended count`,python:`FUNCTION extend a repeat count
    Move previously read digits one decimal place to the left
    Add the new units digit
    Return the extended count`},walkthrough:`1. The prefix of the count is 1, then digit 2 arrives.
2. The earlier 1 now means ten; the new 2 contributes two units.
3. Return 12.`,pythonWalkthrough:`1. The prefix of the count is 1, then digit 2 arrives.
2. The earlier 1 now means ten; the new 2 contributes two units.
3. Return 12.`,explanation:"This prepares the parser for multi-digit counts before any bracket processing begins.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`count = 1
digit = 2
Output = 12`}],n=[{args:[1,2],want:12},{args:[0,3],want:3},{args:[12,0],want:120}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
