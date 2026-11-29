const t="A staircase has n rows. Row one contains one tile, row two contains two, and so on. Return the total number of tiles. Use 0 through 10,000 rows.\n\n**Examples**\n\n```text\nn = 4\nOutput = 10\n```\n\n```text\nn = 0\nOutput = 0\n```",n=[{title:"Count tiles in growing rows",intuition:"Moving to the next row adds exactly one more tile than the preceding row.",approach:"Add the tile counts of rows one through n to a running total.",hints:["How many tiles does the last row contribute?"],code:`function solve(n) {
    let tiles = 0;
    for (let row = 1; row <= n; row++) {
        tiles += row;
    }
    return tiles;
}`,pythonCode:`def solve(n):
    return sum(range(1, n + 1))`,englishPseudocode:{javascript:`FUNCTION count tiles in growing rows
    Begin with the empty staircase
    For each row from one to the requested size:
        Add the tile count of this row
    Return the number of tiles`,python:`FUNCTION count tiles in growing rows
    Begin with the empty staircase
    For each row from one to the requested size:
        Add the tile count of this row
    Return the number of tiles`},walkthrough:`For four rows, start with 0.
Add 1, 2, 3, then 4. The totals are 1, 3, 6, 10.
Return 10.`,pythonWalkthrough:`For four rows, start with 0.
Add 1, 2, 3, then 4. The totals are 1, 3, 6, 10.
Return 10.`,explanation:"Each tile belongs to exactly one row, so no tile is omitted or counted twice.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of staircase rows"},example:`n = 4
Output = 10`}],e=[{args:[4],want:10},{args:[0],want:0},{args:[1],want:1}],o={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,o as default,t as descriptionMarkdown,n as solutions};
