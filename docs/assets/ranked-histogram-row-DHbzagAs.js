const e=`Given vertical heights just above a row and the new row of zeroes and ones, return the heights of consecutive ones ending at this row.

**Examples**

~~~text
above = [2, 1, 0]
row = [1, 0, 1]
Output = [3, 0, 1]
~~~

~~~text
above = [0, 0]
row = [0, 0]
Output = [0, 0]
~~~`,o=[{args:[[2,1,0],[1,0,1]],want:[3,0,1]},{args:[[0,0],[0,0]],want:[0,0]},{args:[[],[]],want:[]}],t=[{title:"Turn one binary row into bar heights",intuition:"Every cell either extends the stack of ones directly above it or breaks that stack.",approach:`Visit each column
    If the cell is zero, record zero
    Otherwise extend the height above by one
Return the new row of heights`,hints:["What height belongs to a zero even when there are several ones above it?"],code:`function solve(above, row) {
    return row.map((cell, i) => cell === 0 ? 0 : above[i] + 1);
}`,pythonCode:`def solve(above, row):
    return [0 if cell == 0 else above[i] + 1 for i, cell in enumerate(row)]`,englishPseudocode:{javascript:`FUNCTION turn one binary row into bar heights
    Visit each column
        If the cell is zero, record zero
        Otherwise extend the height above by one
    Return the new row of heights`,python:`FUNCTION turn one binary row into bar heights
    Visit each column
        If the cell is zero, record zero
        Otherwise extend the height above by one
    Return the new row of heights`},walkthrough:"Column zero extends two ones to three. Column one contains zero so its height drops from one to zero. Column two starts a new bar of height one. Return [3,0,1].",pythonWalkthrough:"Column zero extends two ones to three. Column one contains zero so its height drops from one to zero. Column two starts a new bar of height one. Return [3,0,1].",explanation:"Every cell either extends the stack of ones directly above it or breaks that stack. Column zero extends two ones to three. Column one contains zero so its height drops from one to zero. Column two starts a new bar of height one. Return [3,0,1].",example:`above = [2, 1, 0]
row = [1, 0, 1]
Output = [3, 0, 1]`,timeComplexity:"O(C)",spaceComplexity:"O(C) including output",variables:{C:"number of columns"}}],n={descriptionMarkdown:e,cases:o,solutions:t};export{o as cases,n as default,e as descriptionMarkdown,t as solutions};
