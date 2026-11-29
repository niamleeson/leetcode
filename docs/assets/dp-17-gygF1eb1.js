const t="With the counts for distances zero through two supplied as [1, 1, 2], calculate only the count for distance three.\n\n**Examples**\n\n```text\ncounts = [1, 1, 2]\nOutput = 3\n```\n\n```text\ncounts = [1, 1, 2, 3]\nOutput = 5\n```",e=[{title:"Fill one stair-table cell",intuition:"The next landing has two possible final moves. Their starting landings are the last two entries of the supplied table, which contains at least two consecutive counts beginning at zero stairs.",approach:"Add the last two counts in the provided table.",hints:["Which two landings could immediately precede this one?"],code:`function solve(counts) {
    return counts.at(-1) + counts.at(-2);
}`,pythonCode:`def solve(counts):
    return counts[-1] + counts[-2]`,englishPseudocode:{javascript:`FUNCTION fill one stair-table cell
    Look up the count one stair before the new landing
    Add the count two stairs before it
    Return the number of routes to the new landing`,python:`FUNCTION fill one stair-table cell
    Look up the count one stair before the new landing
    Add the count two stairs before it
    Return the number of routes to the new landing`},walkthrough:`The supplied table is [1, 1, 2].
A final single step contributes the last count, 2.
A final double step contributes the previous count, 1.
Return 3 for distance three.`,pythonWalkthrough:`The supplied table is [1, 1, 2].
A final single step contributes the last count, 2.
A final double step contributes the previous count, 1.
Return 3 for distance three.`,explanation:"The two incoming groups use different final moves, so adding their counts covers every arrival exactly once.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`counts = [1, 1, 2]
Output = 3`}],n=[{args:[[1,1,2]],want:3},{args:[[1,1,2,3]],want:5}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
