const e="Given a nonnegative number of mittens, return whether exactly one is left after pairing them all.\n\n**Examples**\n\n```text\nn = 7\nOutput = true\n```\n\n```text\nn = 6\nOutput = false\n```",n=[{title:"Is one mitten left over?",intuition:"Groups of two leave either zero or one item.",approach:"Look for a remainder after grouping the mittens in twos.",hints:["How many mittens remain after removing any complete pair?"],code:`function solve(n) {
    return n % 2 === 1;
}`,pythonCode:`def solve(n):
    return n % 2 == 1`,englishPseudocode:{javascript:`FUNCTION is one mitten left over?
    Form as many pairs as possible
    Return whether a single mitten remains`,python:`FUNCTION is one mitten left over?
    Form as many pairs as possible
    Return whether a single mitten remains`},walkthrough:`Seven mittens make three pairs.
One mitten remains, so return true.`,pythonWalkthrough:`Seven mittens make three pairs.
One mitten remains, so return true.`,explanation:"An even number can be fully paired. An odd number leaves exactly one mitten.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`n = 7
Output = true`}],t=[{args:[7],want:!0},{args:[6],want:!1},{args:[0],want:!1}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
