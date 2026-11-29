const t=`Given a positive whole number n and a known positive divisor d, return its partner factor in n and whether the pair uses the same number twice. Return [partner, same].

**Examples**

\`\`\`text
n = 12
d = 3
Output = [4, false]
\`\`\`

\`\`\`text
n = 16
d = 4
Output = [4, true]
\`\`\``,e=[{title:"Pair a factor with its partner",intuition:"Every factor has a partner that completes the product. At a perfect square, the square root partners with itself.",hints:["What number times d would reproduce n?"],approach:"Divide the whole number by its known factor and compare the partners.",explanation:"Ordinary pairs account for two distinct divisors. A self-pair contributes only one.",code:`function solve(n, d) {
    const partner = n / d;
    return [partner, partner === d];
}`,pythonCode:`def solve(n, d):
    partner = n // d
    return [partner, partner == d]`,englishPseudocode:{javascript:`FUNCTION pair a factor with its partner
    Find the other factor in the same product.
    Return that partner and whether the two factors coincide.`,python:`FUNCTION pair a factor with its partner
    Find the other factor in the same product.
    Return that partner and whether the two factors coincide.`},walkthrough:`For 12 and factor 3, the partner is 4 because 3 times 4 is 12.
The partners differ, so return [4, false].`,pythonWalkthrough:`For 12 and factor 3, the partner is 4 because 3 times 4 is 12.
The partners differ, so return [4, false].`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`n = 12
d = 3
Output = [4, false]`}],r=[{args:[12,3],want:[4,!1]},{args:[16,4],want:[4,!0]},{args:[1,1],want:[1,!0]}],n={descriptionMarkdown:t,solutions:e,cases:r};export{r as cases,n as default,t as descriptionMarkdown,e as solutions};
