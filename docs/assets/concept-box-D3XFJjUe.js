const e=`A rectangular garden extends from [0, 0] to [width, height], including its edges. Return whether [x, y] is in the garden. All inputs are integers, and sizes are nonnegative.

**Examples**

\`\`\`text
x = 3
y = 1
width = 3
height = 2
Output = true
\`\`\`

\`\`\`text
x = 3
y = 3
width = 3
height = 2
Output = false
\`\`\``,t=[{title:"Is a point inside the garden?",intuition:"A point is inside exactly when both coordinates are within their own bounds.",approach:"Check the horizontal and vertical bounds independently, including the edges.",hints:["Can the correct horizontal coordinate compensate for a vertical coordinate outside?"],code:`function solve(x, y, width, height) {
    return 0 <= x && x <= width && 0 <= y && y <= height;
}`,pythonCode:`def solve(x, y, width, height):
    return 0 <= x <= width and 0 <= y <= height`,englishPseudocode:{javascript:`FUNCTION is a point inside the garden?
    Check whether the point lies between the horizontal boundaries
    Check whether it lies between the vertical boundaries
    Return whether it passes both checks`,python:`FUNCTION is a point inside the garden?
    Check whether the point lies between the horizontal boundaries
    Check whether it lies between the vertical boundaries
    Return whether it passes both checks`},walkthrough:`The garden ends at [3, 2]. Test [3, 1].
The horizontal coordinate 3 is on the included right edge.
The vertical coordinate 1 lies between 0 and 2. Return true.`,pythonWalkthrough:`The garden ends at [3, 2]. Test [3, 1].
The horizontal coordinate 3 is on the included right edge.
The vertical coordinate 1 lies between 0 and 2. Return true.`,explanation:"Inside a rectangle means belonging to both intervals simultaneously.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`x = 3
y = 1
width = 3
height = 2
Output = true`}],n=[{args:[3,1,3,2],want:!0},{args:[3,3,3,2],want:!1},{args:[-1,1,3,2],want:!1}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
