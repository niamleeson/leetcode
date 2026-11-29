const e=`Trial divisors smaller than d have already been fully removed from positive integer remaining. Assume d is at least two. Return whether any composite factor pair with both factors at least d could still fit by size; this size test need not prove that a pair actually exists.

**Examples**

\`\`\`text
remaining = 7
d = 3
Output = false
\`\`\`

\`\`\`text
remaining = 9
d = 3
Output = true
\`\`\`

\`\`\`text
remaining = 1
d = 2
Output = false
\`\`\``,t=[{title:"Decide whether a factor pair still fits",intuition:"If even the smallest allowed pair is too large, no two remaining factors can multiply to this number.",approach:"Compare the product of two copies of the next possible divisor with the remaining integer.",hints:["If one factor is at least d and a second is also at least d, how small could their product be?"],code:`function solve(remaining, d) {
    return d * d <= remaining;
}`,pythonCode:`def solve(remaining, d):
    return d * d <= remaining`,englishPseudocode:{javascript:`FUNCTION decide whether a factor pair still fits
    Find the product of the smallest pair still possible
    Return whether that pair could fit within the remaining number`,python:`FUNCTION decide whether a factor pair still fits
    Find the product of the smallest pair still possible
    Return whether that pair could fit within the remaining number`},walkthrough:`The remainder is 7 and the next trial divisor is 3.
The smallest available pair would be 3 times 3, which is 9.
9 exceeds 7. Return false. Because 2 was already ruled out and 7 is greater than 1, the remainder is prime.`,pythonWalkthrough:`The remainder is 7 and the next trial divisor is 3.
The smallest available pair would be 3 times 3, which is 9.
9 exceeds 7. Return false. Because 2 was already ruled out and 7 is greater than 1, the remainder is prime.`,explanation:"When the size test fails, a remainder greater than one must be the final prime. The remainder one contributes no factor.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`remaining = 7
d = 3
Output = false`}],a=[{args:[7,3],want:!1},{args:[9,3],want:!0},{args:[1,2],want:!1},{args:[13,3],want:!0}],i={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,i as default,e as descriptionMarkdown,t as solutions};
