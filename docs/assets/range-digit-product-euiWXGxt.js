const t="Return the product of all decimal digits of the positive integer n.\n\n**Examples**\n\n```text\nn = 234\nOutput = 24\n```\n\n```text\nn = 105\nOutput = 0\n```",n=[{title:"Multiply the digits of a positive number",intuition:"The same loop that added the digits can multiply them. Start at one, since multiplying by zero would lose every result.",hints:["How should a zero digit affect the product in 105?"],approach:"Read and remove one rightmost digit each pass. Multiply it into the product before the next pass.",code:`function solve(n) {
    let product = 1;
    while (n > 0) {
        product *= n % 10;
        n = Math.floor(n / 10);
    }
    return product;
}`,pythonCode:`def solve(n):
    product = 1
    while n > 0:
        product *= n % 10
        n //= 10
    return product`,englishPseudocode:{javascript:`FUNCTION multiply decimal digits
    Start the product at one
    While digits remain:
        Multiply by the rightmost digit
        Discard that digit
    Return the product`,python:`FUNCTION multiply decimal digits
    Start the product at one
    While digits remain:
        Multiply by the rightmost digit
        Discard that digit
    Return the product`},walkthrough:"Start at 234 with product 1. Read 4 → product 4; remaining 23. Read 3 → product 12; remaining 2. Read 2 → product 24; remaining 0. Return 24.",pythonWalkthrough:"Start at 234 with product 1. Read 4 → product 4; remaining 23. Read 3 → product 12; remaining 2. Read 2 → product 24; remaining 0. Return 24.",explanation:"Multiplication includes every digit exactly once, including any zero inside the number.",timeComplexity:"O(D)",spaceComplexity:"O(1)",variables:{D:"number of decimal digits"},example:`n = 234
Output = 24`}],e=[{args:[234],want:24},{args:[105],want:0},{args:[7],want:7}],i={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,i as default,t as descriptionMarkdown,n as solutions};
