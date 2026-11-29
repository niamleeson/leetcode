const e="Lemonade costs 5. A customer pays 10. Given the number of five-dollar bills you have, return the count left after giving change, or −1 if you cannot.\n\n**Examples**\n\n```text\nfives = 2\nOutput = 1\n```\n\n```text\nfives = 0\nOutput = -1\n```",n=[{title:"Give one customer change",intuition:"Only one denomination can cover the five dollars owed.",approach:"If no five is available, report failure. Return the number of fives left after paying one.",hints:["How much change does a ten require?"],code:`function solve(fives) {
    if (fives === 0) return -1;
    return fives - 1;
}`,pythonCode:`def solve(fives):
    if fives == 0:
        return -1
    return fives - 1`,englishPseudocode:{javascript:`FUNCTION Give one customer change
    If no five is available, report failure.
    Return the number of fives left after paying one.`,python:`FUNCTION Give one customer change
    If no five is available, report failure.
    Return the number of fives left after paying one.`},walkthrough:`With two fives, the customer needs one.
Hand it over. One five remains.`,pythonWalkthrough:`With two fives, the customer needs one.
Hand it over. One five remains.`,explanation:"You can serve this customer exactly when the till holds a five.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`fives = 2
Output = 1`}],t=[{args:[2],want:1},{args:[0],want:-1}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
