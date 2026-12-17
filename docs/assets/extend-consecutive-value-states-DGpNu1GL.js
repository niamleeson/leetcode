const e="One occurrence of x is about to be processed. You may keep it, increment it once, or skip it. Before this occurrence, the longest consecutive chains ending at x − 1, x, and x + 1 had lengths `before`, `same`, and `above`. A missing chain has length zero. Write `solve(before, same, above)` to return the new best lengths ending at x and x + 1.\n\n**Examples**\n\n```text\nbefore = 3\nsame = 1\nabove = 0\nOutput = [4,2]\n```\n\n```text\nbefore = 0\nsame = 0\nabove = 0\nOutput = [1,1]\n```",n={question:"Which lengths must you read before writing either new length? Can the new occurrence extend a chain it just created?",answer:"Keeping x reads the old chain at x − 1. Incrementing it reads the old chain at x. Both choices consume the same occurrence."},t=[{title:"Update two consecutive ending values",intuition:"Think of keep and increment as two branches from the same snapshot.",approach:"For endpoint x, compare the old length with before + 1. For endpoint x + 1, compare the old length with same + 1.",hints:["What length can a single value start when the needed predecessor has no chain?","Why is skipping represented by preserving the old best?"],explanation:"An increasing consecutive chain ending at value v can grow only from a chain ending at v − 1. Saving both old inputs prevents a single x from filling two consecutive positions.",code:`function solve(before, same, above) {
    return [Math.max(same, before + 1), Math.max(above, same + 1)];
}`,pythonCode:`def solve(before, same, above):
    return [max(same, before + 1), max(above, same + 1)]`,englishPseudocode:{javascript:`FUNCTION update two consecutive ending values
    Compare keeping the old x length with appending this occurrence to the x − 1 chain
    Compare keeping the old x + 1 length with appending to the old x chain
    Return both new lengths`,python:`FUNCTION update two consecutive ending values
    Compare keeping the old x length with appending this occurrence to the x − 1 chain
    Compare keeping the old x + 1 length with appending to the old x chain
    Return both new lengths`},walkthrough:`1. With lengths [3, 1, 0], keeping x extends the length-3 predecessor to 4.
2. Incrementing x uses the old length at x, which was 1, to make length 2. Return [4, 2].`,pythonWalkthrough:`1. With lengths [3, 1, 0], keeping x extends the length-3 predecessor to 4.
2. Incrementing x uses the old length at x, which was 1, to make length 2. Return [4, 2].`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`before = 3
same = 1
above = 0
Output = [4,2]`}],o=[{args:[3,1,0],want:[4,2]},{args:[0,0,0],want:[1,1]},{args:[1,2,5],want:[2,5]}],a={descriptionMarkdown:e,designCheck:n,solutions:t,cases:o};export{o as cases,a as default,e as descriptionMarkdown,n as designCheck,t as solutions};
