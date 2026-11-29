const e=`Given two positive integer lengths, return the longest whole-number piece length that divides both without waste.

**Examples**

\`\`\`text
a = 18
b = 12
Output = 6
\`\`\`

\`\`\`text
a = 7
b = 11
Output = 1
\`\`\``,t=[{title:"Cut two ribbons into equal pieces",intuition:"A shared piece size divides the longer ribbon and the shorter ribbon exactly when it divides the shorter one and the leftover length.",approach:"Replace the two lengths with the shorter length and the remainder until the second length is zero.",hints:["If the remainder is zero, which ribbon is already a perfect piece size?"],code:`function solve(a, b) {
    while (b !== 0) {
        const left = a % b;
        a = b;
        b = left;
    }
    return a;
}`,pythonCode:`def solve(a, b):
    while b:
        a, b = b, a % b
    return a`,englishPseudocode:{javascript:`FUNCTION cut two ribbons into equal pieces
    While the second length is positive:
        Remove its whole copies from the first length
        Use the second length and the leftover as the new pair
    Return the last positive length`,python:`FUNCTION cut two ribbons into equal pieces
    While the second length is positive:
        Remove its whole copies from the first length
        Use the second length and the leftover as the new pair
    Return the last positive length`},walkthrough:`For lengths 18 and 12, the leftover is 6. Continue with 12 and 6.
Twelve splits into two pieces of 6 with nothing left.
Return 6.`,pythonWalkthrough:`For lengths 18 and 12, the leftover is 6. Continue with 12 and 6.
Twelve splits into two pieces of 6 with nothing left.
Return 6.`,explanation:"The common divisors survive every replacement. The last positive length divides itself and zero, so it is the greatest common divisor.",timeComplexity:"O(log M)",spaceComplexity:"O(1)",variables:{M:"larger input length"},example:`a = 18
b = 12
Output = 6`}],n=[{args:[18,12],want:6},{args:[7,11],want:1},{args:[8,8],want:8}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
