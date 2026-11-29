const e="A wheel displays a digit from zero through nine. Return [one turn backward, one turn forward] with wraparound.\n\n**Examples**\n\n```text\ndigit = 0\nOutput = [9, 1]\n```\n\n```text\ndigit = 9\nOutput = [8, 0]\n```",t=[{title:"Turn one lock wheel",intuition:"Turning past either end returns to the opposite end of the same ten-digit cycle.",approach:"Use the remainder after a full turn to keep each new position on the dial.",hints:["What comes immediately before zero on a lock wheel?"],code:`function solve(digit) {
    return [(digit + 9) % 10, (digit + 1) % 10];
}`,pythonCode:`def solve(digit):
    return [(digit - 1) % 10, (digit + 1) % 10]`,englishPseudocode:{javascript:`FUNCTION turn one lock wheel
    Move one position backward around the ten-digit wheel
    Move one position forward around the wheel
    Return both digits in that order`,python:`FUNCTION turn one lock wheel
    Move one position backward around the ten-digit wheel
    Move one position forward around the wheel
    Return both digits in that order`},walkthrough:`Digit 0.
The previous position wraps to 9 and the next is 1.
Return [9,1].`,pythonWalkthrough:`Digit 0.
The previous position wraps to 9 and the next is 1.
Return [9,1].`,explanation:"Doing this at each wheel independently generates all one-turn states. The visited set can also exclude deadends.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`digit = 0
Output = [9, 1]`}],n=[{args:[0],want:[9,1]},{args:[9],want:[8,0]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
