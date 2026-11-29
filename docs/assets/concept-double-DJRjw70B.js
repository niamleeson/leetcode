const n=`A counter wraps at a positive modulus. Its current reading n is between zero and modulus minus one. Return the reading after doubling it. Inputs are at most one million.

**Examples**

\`\`\`text
n = 5
modulus = 7
Output = 3
\`\`\`

\`\`\`text
n = 0
modulus = 1
Output = 0
\`\`\``,e=[{title:"Double a number and keep its remainder",intuition:"A number and its remainder land on the same position of a circular counter.",approach:"Double the reading, then reduce it to a valid position by taking the remainder.",hints:["If the doubled value passes the last position, how do you find its position on the next turn?"],code:`function solve(n, modulus) {
    return (n * 2) % modulus;
}`,pythonCode:`def solve(n, modulus):
    return (n * 2) % modulus`,englishPseudocode:{javascript:`FUNCTION double a number and keep its remainder
    Double the current value
    Discard complete turns around the counter
    Return the remaining position`,python:`FUNCTION double a number and keep its remainder
    Double the current value
    Discard complete turns around the counter
    Return the remaining position`},walkthrough:`The counter has seven positions and shows 5.
Doubling gives 10, one full turn of 7 and 3 more positions.
Return 3.`,pythonWalkthrough:`The counter has seven positions and shows 5.
Doubling gives 10, one full turn of 7 and 3 more positions.
Return 3.`,explanation:"Removing complete turns preserves the position because each turn ends where it began.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`n = 5
modulus = 7
Output = 3`}],t=[{args:[5,7],want:3},{args:[0,1],want:0},{args:[2,8],want:4}],o={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,o as default,n as descriptionMarkdown,e as solutions};
