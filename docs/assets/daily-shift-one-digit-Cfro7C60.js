const e=`Write solve(letter, digit). Given a lowercase English letter and a single decimal digit as a string, return the letter that many steps later in the alphabet. The result always stays at or before z.

**Examples**

\`\`\`text
letter = "m"
digit = "3"
Output = "p"
\`\`\`

Three steps from m pass through n and o and land on p.

\`\`\`text
letter = "z"
digit = "0"
Output = "z"
\`\`\`

A shift of zero keeps the starting letter.`,t={question:"What numeric quantities should be added when the inputs are the characters m and 3?",answer:"Start with the character code for m, add the numeric value 3, then convert the resulting code back to a letter."},n=[{title:"Shift one lowercase letter by a digit",intuition:"Lowercase ASCII letters occupy consecutive character codes. Stepping forward in the alphabet is an integer addition.",approach:"Read the letter’s character code, convert the digit to a number, add the offset, and convert the sum back to a character.",hints:["How many steps forward does the character 0 mean?","Can you convert the digit to a number before adding it?"],explanation:"Consecutive lowercase English letters differ by one code point. The input guarantees the sum remains inside the lowercase range, so no wraparound is needed.",code:`function solve(letter, digit) {
    const offset = Number(digit);
    return String.fromCharCode(letter.charCodeAt(0) + offset);
}`,pythonCode:`def solve(letter, digit):
    offset = int(digit)
    return chr(ord(letter) + offset)`,englishPseudocode:{javascript:`FUNCTION shift one letter
    Convert the digit character to its numeric value
    Add the value to the code for the letter
    RETURN the letter with that new code`,python:`FUNCTION shift one letter
    Convert the digit character to its numeric value
    Add the value to the code for the letter
    RETURN the letter with that new code`},walkthrough:'Number("3") gives 3. The code for m is 109. String.fromCharCode(112) returns p.',pythonWalkthrough:'int("3") gives 3. ord("m") gives 109, so chr(109 + 3) returns "p".',timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`letter = "m"
digit = "3"
Output = "p"`}],r=[{args:["m","3"],want:"p"},{args:["z","0"],want:"z"},{args:["a","9"],want:"j"},{args:["y","1"],want:"z"},{args:["b","0"],want:"b"}],a={descriptionMarkdown:e,designCheck:t,solutions:n,cases:r};export{r as cases,a as default,e as descriptionMarkdown,t as designCheck,n as solutions};
