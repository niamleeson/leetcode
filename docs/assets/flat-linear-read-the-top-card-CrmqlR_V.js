const t="Cards are listed bottom first and top last. Return the value on top of this nonempty pile.\n\n**Examples**\n\n```text\ncards = [8, 3, 5]\nOutput = 5\n```\n\n```text\ncards = [2]\nOutput = 2\n```",e=[{title:"Read the top card",intuition:"Only the final slot is directly accessible from the top.",approach:"Read the last card in the pile and return its value.",hints:["Which slot was placed most recently?"],code:`function solve(cards) {
    return cards.at(-1);
}`,pythonCode:`def solve(cards):
    return cards[-1]`,englishPseudocode:{javascript:`FUNCTION read the top card
    Read the last card in the pile and return its value`,python:`FUNCTION read the top card
    Read the last card in the pile and return its value`},walkthrough:`1. The pile [8,3,5] was built in that order.
2. The last card placed was 5. Return 5.`,pythonWalkthrough:`1. The pile [8,3,5] was built in that order.
2. The last card placed was 5. Return 5.`,explanation:"A top lookup leaves every card in the same position.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`cards = [8, 3, 5]
Output = 5`}],a=[{args:[[8,3,5]],want:5},{args:[[2]],want:2}],n={descriptionMarkdown:t,solutions:e,cases:a};export{a as cases,n as default,t as descriptionMarkdown,e as solutions};
