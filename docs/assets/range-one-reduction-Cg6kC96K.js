const e="Given a positive integer num, do exactly one operation. Halve it if it is even. Otherwise subtract one. Return the new number.\n\n**Examples**\n\n```text\nnum = 8\nOutput = 4\n```\n\n```text\nnum = 7\nOutput = 6\n```",n=[{title:"Choose the next number",intuition:"An even number splits into two equal whole parts. An odd number must lose one first.",hints:["What does a remainder of zero after dividing by two tell you?"],approach:"Check parity and apply just the corresponding operation.",code:`function solve(num) {
    if (num % 2 === 0) {
        return num / 2;
    }
    return num - 1;
}`,pythonCode:`def solve(num):
    if num % 2 == 0:
        return num // 2
    return num - 1`,englishPseudocode:{javascript:`FUNCTION choose the next number
    If the number splits into two equal whole parts:
        Return half of it
    Otherwise return one less`,python:`FUNCTION choose the next number
    If the number splits into two equal whole parts:
        Return half of it
    Otherwise return one less`},walkthrough:"8 has no remainder when divided by 2, so return 4. On a separate input of 7 there is a remainder, so subtract one and return 6.",pythonWalkthrough:"8 has no remainder when divided by 2, so return 4. On a separate input of 7 there is a remainder, so subtract one and return 6.",explanation:"Both operations strictly decrease a positive input and leave a nonnegative integer.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`num = 8
Output = 4`}],t=[{args:[8],want:4},{args:[7],want:6},{args:[1],want:0}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
