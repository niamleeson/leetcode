const o=`An n by n square rotates clockwise. Given an original row and column, return the destination coordinates. Positions start at zero.

**Examples**

~~~text
n = 3
row = 0
col = 1
Output = [1, 2]
~~~

~~~text
n = 4
row = 3
col = 0
Output = [0, 0]
~~~`,e=[{args:[3,0,1],want:[1,2]},{args:[4,3,0],want:[0,0]},{args:[1,0,0],want:[0,0]}],t=[{title:"Follow one cell through a quarter turn",intuition:"Moving right in the old square moves down in the new one. Moving down in the old square moves left in the new one.",approach:`Use the old column as the destination row
Count backward from the last column by the old row to locate the destination column`,hints:["Where does the top-left corner of a three-by-three square arrive?"],code:`function solve(n, row, col) {
    return [col, n - 1 - row];
}`,pythonCode:`def solve(n, row, col):
    return [col, n - 1 - row]`,englishPseudocode:{javascript:`FUNCTION follow one cell through a quarter turn
    Use the old column as the destination row
    Count backward from the last column by the old row to locate the destination column`,python:`FUNCTION follow one cell through a quarter turn
    Use the old column as the destination row
    Count backward from the last column by the old row to locate the destination column`},walkthrough:"In a three-by-three square the top-middle cell has coordinates (0,1). Column one becomes row one. The old row was at the top, so the destination is the last column, two. Return [1,2].",pythonWalkthrough:"In a three-by-three square the top-middle cell has coordinates (0,1). Column one becomes row one. The old row was at the top, so the destination is the last column, two. Return [1,2].",explanation:"Moving right in the old square moves down in the new one. Moving down in the old square moves left in the new one. In a three-by-three square the top-middle cell has coordinates (0,1). Column one becomes row one. The old row was at the top, so the destination is the last column, two. Return [1,2].",example:`n = 3
row = 0
col = 1
Output = [1, 2]`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],n={descriptionMarkdown:o,cases:e,solutions:t};export{e as cases,n as default,o as descriptionMarkdown,t as solutions};
