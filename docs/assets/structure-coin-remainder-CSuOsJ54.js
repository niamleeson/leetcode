const e="You may buy unlimited coins of values 3 and 5. Given remainder r from 0 through 2, find the smallest multiple of 5 whose remainder on division by 3 is r. Adding another 3 will keep that remainder.\n\n**Examples**\n\n```text\nr = 1\nOutput = 10\n```\n\n```text\nr = 2\nOutput = 5\n```",n=[{title:"Find the first reachable amount with a remainder",intuition:"The first three multiples of 5 land in the three possible remainder classes modulo 3.",hints:["What remainders do 0, 5 and 10 leave?"],approach:"Try those multiples in order and return the first one in the requested class.",explanation:"Adding threes produces every larger amount in the same remainder class once its first reachable amount is known.",code:`function solve(r) {
    for (let amount = 0; amount <= 10; amount += 5) {
        if (amount % 3 === r) return amount;
    }
}`,pythonCode:`def solve(r):
    for amount in (0, 5, 10):
        if amount % 3 == r:
            return amount`,englishPseudocode:{javascript:`FUNCTION find the first reachable amount with a remainder
    Try the three smallest multiples of five in increasing order.
        Return the first that has the requested remainder on division by three.`,python:`FUNCTION find the first reachable amount with a remainder
    Try the three smallest multiples of five in increasing order.
        Return the first that has the requested remainder on division by three.`},walkthrough:"For remainder 1, amount 0 leaves 0. Amount 5 leaves 2. Amount 10 leaves 1. Return 10.",pythonWalkthrough:"For remainder 1, amount 0 leaves 0. Amount 5 leaves 2. Amount 10 leaves 1. Return 10.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`r = 1
Output = 10`}],t=[{args:[1],want:10},{args:[2],want:5},{args:[0],want:0}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
