const e="The numeric stack has at least two entries, ordered bottom to top. Return [left operand, right operand] for a binary operator without changing the pile.\n\n**Examples**\n\n```text\npile = [9, 7, 2]\nOutput = [7, 2]\n```\n\n```text\npile = [1, -4]\nOutput = [1, -4]\n```",t=[{title:"Read the operand below the top",intuition:"The most recent operand is the right operand, and the previous one is the left operand.",approach:"Read the entry below the top as the left operand. Read the top as the right operand. Return the ordered pair.",hints:["For subtraction, which order must the pair have?"],code:`function solve(pile) {
    return [pile.at(-2), pile.at(-1)];
}`,pythonCode:`def solve(pile):
    return [pile[-2], pile[-1]]`,englishPseudocode:{javascript:`FUNCTION read the operand below the top
    Read the entry below the top as the left operand
    Read the top as the right operand
    Return the ordered pair`,python:`FUNCTION read the operand below the top
    Read the entry below the top as the left operand
    Read the top as the right operand
    Return the ordered pair`},walkthrough:`1. For [9,7,2] the top is 2, which goes on the right.
2. The 7 underneath goes on the left. Return [7,2].`,pythonWalkthrough:`1. For [9,7,2] the top is 2, which goes on the right.
2. The 7 underneath goes on the left. Return [7,2].`,explanation:"Keeping the operand order matters for every operator that changes meaning when swapped.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`pile = [9, 7, 2]
Output = [7, 2]`}],n=[{args:[[9,7,2]],want:[7,2]},{args:[[1,-4]],want:[1,-4]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
