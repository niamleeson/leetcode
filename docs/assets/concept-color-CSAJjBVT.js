const e=`Square [0, 0] is light on a checkerboard. Each horizontal or vertical move changes color. Return whether [row, col] is light. Coordinates are nonnegative integers.

**Examples**

\`\`\`text
row = 2
col = 1
Output = false
\`\`\`

\`\`\`text
row = 0
col = 0
Output = true
\`\`\``,o=[{title:"Check the color of a grid square",intuition:"A route of row vertical steps and col horizontal steps flips color that many times. An even number of flips restores the starting color.",approach:"Count horizontal and vertical moves together, then check whether that count is even.",hints:["Would doing one horizontal and one vertical move change the color overall?"],code:`function solve(row, col) {
    return (row + col) % 2 === 0;
}`,pythonCode:`def solve(row, col):
    return (row + col) % 2 == 0`,englishPseudocode:{javascript:`FUNCTION check the color of a grid square
    Count the vertical and horizontal steps from the light origin
    Return whether their combined count contains only complete pairs`,python:`FUNCTION check the color of a grid square
    Count the vertical and horizontal steps from the light origin
    Return whether their combined count contains only complete pairs`},walkthrough:`For [2, 1] there are three moves from the origin.
The colors go dark, light, dark. Return false.`,pythonWalkthrough:`For [2, 1] there are three moves from the origin.
The colors go dark, light, dark. Return false.`,explanation:"Changing either coordinate by one flips the result, as a checkerboard requires.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`row = 2
col = 1
Output = false`}],t=[{args:[2,1],want:!1},{args:[0,0],want:!0},{args:[1,1],want:!0}],r={descriptionMarkdown:e,solutions:o,cases:t};export{t as cases,r as default,e as descriptionMarkdown,o as solutions};
