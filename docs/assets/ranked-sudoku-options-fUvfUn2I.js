const e=`Given digits already used in the square's row, column and three-by-three box, return the allowed digits from one through nine in ascending order.

**Examples**

~~~text
row = [1, 2, 3]
col = [4, 5, 6]
box = [7, 8]
Output = [9]
~~~

~~~text
row = []
col = []
box = []
Output = [1, 2, 3, 4, 5, 6, 7, 8, 9]
~~~`,o=[{args:[[1,2,3],[4,5,6],[7,8]],want:[9]},{args:[[],[],[]],want:[1,2,3,4,5,6,7,8,9]},{args:[[1,2,3],[4,5,6],[7,8,9]],want:[]}],t=[{title:"Find the legal digits for one Sudoku square",intuition:"A digit is legal only if it is absent from all three sets of constraints.",approach:`Collect the occupied digits from all three groups
Try each digit from one through nine
    Keep it when no group already uses it
Return the allowed digits`,hints:["If a digit appears only in the box, can it still be placed?"],code:`function solve(row, col, box) {
    const used = new Set([...row, ...col, ...box]);
    const allowed = [];
    for (let digit = 1; digit <= 9; digit++) {
        if (!used.has(digit)) allowed.push(digit);
    }
    return allowed;
}`,pythonCode:`def solve(row, col, box):
    used = set(row) | set(col) | set(box)
    return [digit for digit in range(1, 10) if digit not in used]`,englishPseudocode:{javascript:`FUNCTION find the legal digits for one Sudoku square
    Collect the occupied digits from all three groups
    Try each digit from one through nine
        Keep it when no group already uses it
    Return the allowed digits`,python:`FUNCTION find the legal digits for one Sudoku square
    Collect the occupied digits from all three groups
    Try each digit from one through nine
        Keep it when no group already uses it
    Return the allowed digits`},walkthrough:"The row blocks one through three. The column blocks four through six. The box blocks seven and eight. Nine is the only surviving digit.",pythonWalkthrough:"The row blocks one through three. The column blocks four through six. The box blocks seven and eight. Nine is the only surviving digit.",explanation:"A digit is legal only if it is absent from all three sets of constraints. The row blocks one through three. The column blocks four through six. The box blocks seven and eight. Nine is the only surviving digit.",example:`row = [1, 2, 3]
col = [4, 5, 6]
box = [7, 8]
Output = [9]`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],n={descriptionMarkdown:e,cases:o,solutions:t};export{o as cases,n as default,e as descriptionMarkdown,t as solutions};
