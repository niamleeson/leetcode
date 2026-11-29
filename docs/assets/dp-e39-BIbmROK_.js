const n=`Cover a two-row, one-column board with dominoes. List the legal tilings.

The board is one column wide. Return a list of tilings. Each tiling is a list of [upper row, lower row] dominoes using zero-based rows.

**Examples**

\`\`\`text
height = 2
Output = [[[0, 1]]]
\`\`\`

\`\`\`text
height = 1
Output = []
\`\`\`

\`\`\`text
height = 4
Output = [[[0, 1], [2, 3]]]
\`\`\``,e=[{title:"Cover one column",intuition:"In a board one column wide, each domino must stand vertically. The first empty cell must pair with the one underneath it.",approach:"Start at the top of the single column and place each vertical domino on the next two unfilled cells. Record each placement by row number.",hints:["What other direction could a domino point in a one-column board?"],code:`function solve(height) {
    if (height % 2 !== 0) return [];
    const tiling = [];
    for (let row = 0; row < height; row += 2) {
        tiling.push([row, row + 1]);
    }
    return [tiling];
}`,pythonCode:`def solve(height):
    if height % 2:
        return []
    tiling = []
    for row in range(0, height, 2):
        tiling.append([row, row + 1])
    return [tiling]`,englishPseudocode:{javascript:`FUNCTION cover one column
    If the column contains an odd number of cells, return no tilings
    Starting at the top, pair each two successive rows with a vertical domino
    Return the single completed tiling`,python:`FUNCTION cover one column
    If the column contains an odd number of cells, return no tilings
    Starting at the top, pair each two successive rows with a vertical domino
    Return the single completed tiling`},walkthrough:`Height 2 gives rows 0 and 1.
The domino covers [0,1].
Both cells are now full.
There is one tiling, containing this one domino.
Return [[[0,1]]].`,pythonWalkthrough:`Height 2 gives rows 0 and 1.
The domino covers [0,1].
Both cells are now full.
There is one tiling, containing this one domino.
Return [[[0,1]]].`,explanation:"Every placement is forced. An odd last cell has no partner, so an odd-height column has zero tilings; an even-height column yields exactly one placement list.",timeComplexity:"O(H)",spaceComplexity:"O(H)",variables:{H:"height of the column"},example:`height = 2
Output = [[[0, 1]]]`}],t=[{args:[2],want:[[[0,1]]]},{args:[1],want:[]},{args:[4],want:[[[0,1],[2,3]]]}],o={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,o as default,n as descriptionMarkdown,e as solutions};
