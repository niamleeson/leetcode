const t="Find the total number of tiles in rows of sizes one through n, using one calculation independent of the number of rows. Use 0 through 10,000 rows.\n\n**Examples**\n\n```text\nn = 4\nOutput = 10\n```\n\n```text\nn = 0\nOutput = 0\n```",e=[{title:"Count the same staircase in one calculation",intuition:"A second upside-down copy fills every row out to the same width. Halving that rectangle gives the original area.",approach:"Pair the staircase with a reversed copy to get equal-width rows, then halve their combined area.",hints:["If a row with one tile pairs with a row of n tiles, how wide is the pair?"],code:`function solve(n) {
    return n * (n + 1) / 2;
}`,pythonCode:`def solve(n):
    return n * (n + 1) // 2`,englishPseudocode:{javascript:`FUNCTION count the same staircase in one calculation
    Pair each staircase row with the matching row from a reversed copy
    Count the tiles in the resulting equal-width rows
    Return half that count to remove the duplicate staircase`,python:`FUNCTION count the same staircase in one calculation
    Pair each staircase row with the matching row from a reversed copy
    Count the tiles in the resulting equal-width rows
    Return half that count to remove the duplicate staircase`},walkthrough:`For four rows, pair 1 with 4, 2 with 3, 3 with 2, and 4 with 1.
Four rows now each have five tiles, twenty total.
Return half, 10.`,pythonWalkthrough:`For four rows, pair 1 with 4, 2 with 3, 3 with 2, and 4 with 1.
Four rows now each have five tiles, twenty total.
Return half, 10.`,explanation:"Each paired row has n plus one tiles, and the rectangle contains precisely two copies of the staircase.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`n = 4
Output = 10`}],n=[{args:[4],want:10},{args:[0],want:0},{args:[99],want:4950}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
