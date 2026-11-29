const t=`digits contains decimal digits as numbers. Read the two digits at valid positions start and start + 1 as one base-ten number.

**Examples**

\`\`\`text
digits = [9, 0, 7]
start = 1
Output = 7
\`\`\`

\`\`\`text
digits = [3, 2]
start = 0
Output = 32
\`\`\``,n=[{title:"Read one two-digit fingerprint",intuition:"Each position has a weight. The left digit counts tens and the right digit counts ones.",approach:"Give the first digit its tens weight, then add the second digit.",hints:["What does a leading zero contribute?"],code:`function solve(digits, start) {
    return digits[start] * 10 + digits[start + 1];
}`,pythonCode:`def solve(digits, start):
    return digits[start] * 10 + digits[start + 1]`,englishPseudocode:{javascript:`FUNCTION read one two-digit fingerprint
    Read the first chosen digit as tens
    Add the following digit as ones
    Return the combined number`,python:`FUNCTION read one two-digit fingerprint
    Read the first chosen digit as tens
    Add the following digit as ones
    Return the combined number`},walkthrough:`1. Take positions 1 and 2 of [9, 0, 7].
2. The digits are 0 and 7.
3. Zero tens plus seven ones is 7.
4. Return 7.`,pythonWalkthrough:`1. Take positions 1 and 2 of [9, 0, 7].
2. The digits are 0 and 7.
3. Zero tens plus seven ones is 7.
4. Return 7.`,explanation:"Fixed-width positional values let neighboring windows share most of their work.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`digits = [9, 0, 7]
start = 1
Output = 7`}],i=[{args:[[9,0,7],1],want:7},{args:[[3,2],0],want:32},{args:[[0,0],0],want:0}],e={descriptionMarkdown:t,solutions:n,cases:i};export{i as cases,e as default,t as descriptionMarkdown,n as solutions};
