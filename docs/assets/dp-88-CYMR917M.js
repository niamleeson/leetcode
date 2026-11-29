const n=`Extend the board to three squares. With only rightward moves, return the number of routes to each square.

cols is a nonnegative number of squares. Return counts from left to right.

**Examples**

\`\`\`text
cols = 3
Output = [1, 1, 1]
\`\`\`

\`\`\`text
cols = 1
Output = [1]
\`\`\`

\`\`\`text
cols = 0
Output = []
\`\`\``,o=[{title:"Walk across one row",intuition:"The first square has one empty route. Every later square on a single row has exactly one entrance, from the previous square.",approach:"Start a count of one and record it for every column from left to right.",hints:["How many neighbors can lead into each square of a single row?"],code:`function solve(cols) {
    let counts = [];
    let ways = 1;
    for (let c = 0; c < cols; c++) {
        counts.push(ways);
    }
    return counts;
}`,pythonCode:`def solve(cols):
    counts = []
    ways = 1
    for c in range(cols):
        counts.append(ways)
    return counts`,englishPseudocode:{javascript:`FUNCTION record routes along one row
    Start with one route on the first square
    For each column, record the count carried from its left
    Return the row of counts`,python:`FUNCTION record routes along one row
    Start with one route on the first square
    For each column, record the count carried from its left
    Return the row of counts`},walkthrough:`1. Begin with the empty route at column 0 and record 1.
2. Only column 0 leads to column 1, so record 1 again.
3. Only column 1 leads to column 2. Return [1, 1, 1].`,pythonWalkthrough:`1. Begin with the empty route at column 0 and record 1.
2. Only column 0 leads to column 1, so record 1 again.
3. Only column 1 leads to column 2. Return [1, 1, 1].`,explanation:"Extending the only route by one forced move produces exactly one new route. The row demonstrates the border values that a larger grid will reuse.",timeComplexity:"O(C)",spaceComplexity:"O(C)",variables:{C:"Number of columns."},example:`cols = 3
Output = [1, 1, 1]`}],e=[{args:[3],want:[1,1,1]},{args:[1],want:[1]},{args:[0],want:[]}],t={descriptionMarkdown:n,solutions:o,cases:e};export{e as cases,t as default,n as descriptionMarkdown,o as solutions};
