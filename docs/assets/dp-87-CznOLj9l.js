const e=`A one-square board starts and ends at the same square. Return the number of routes, counting the empty route once.

Count only paths using zero moves. Positions are given as zero-based row and column values.

**Examples**

\`\`\`text
row = 0
col = 0
endRow = 0
endCol = 0
Output = 1
\`\`\`

\`\`\`text
row = 0
col = 0
endRow = 0
endCol = 1
Output = 0
\`\`\``,n=[{title:"Stand at the destination",intuition:"With no moves available, the empty route succeeds exactly when the current square is already the destination.",approach:"Compare the current row and column with the destination and turn the result into a route count.",hints:["What counts as finishing when no moves remain?"],code:`function solve(row, col, endRow, endCol) {
    if (row === endRow && col === endCol) return 1;
    return 0;
}`,pythonCode:`def solve(row, col, endRow, endCol):
    if row == endRow and col == endCol:
        return 1
    return 0`,englishPseudocode:{javascript:`FUNCTION count ways to finish without moving
    If the current square is the destination, count one finished route
    Otherwise return zero`,python:`FUNCTION count ways to finish without moving
    If the current square is the destination, count one finished route
    Otherwise return zero`},walkthrough:`1. Start at (0, 0) on the one-square board.
2. The destination is (0, 0), so the empty sequence of moves has arrived.
3. Return 1.`,pythonWalkthrough:`1. Start at (0, 0) on the one-square board.
2. The destination is (0, 0), so the empty sequence of moves has arrived.
3. Return 1.`,explanation:"Counting the empty sequence as one successful way lets an incoming move finish a route when it arrives. A count of zero here would discard every completed route.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`row = 0
col = 0
endRow = 0
endCol = 0
Output = 1`}],t=[{args:[0,0,0,0],want:1},{args:[0,0,0,1],want:0}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
