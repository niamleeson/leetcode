const e=`Two nonzero directions are supplied as [horizontal change, vertical change]. Return whether the directions lie along the same line, including opposite directions. All components are integers between -1000 and 1000.

**Examples**

\`\`\`text
first = [1, 2]
second = [-2, -4]
Output = true
\`\`\`

\`\`\`text
first = [0, 2]
second = [0, -1]
Output = true
\`\`\``,t=[{title:"Check whether two directions are parallel",intuition:"Parallel directions have proportional horizontal and vertical changes. Cross-multiplying compares the ratios even for vertical lines.",approach:"Multiply the first horizontal change by the second vertical change. Compare it with the product using the other horizontal and vertical pair.",hints:["How can you compare slopes without dividing by a horizontal change of zero?"],code:`function solve(first, second) {
    const [dx1, dy1] = first;
    const [dx2, dy2] = second;
    return dx1 * dy2 === dy1 * dx2;
}`,pythonCode:`def solve(first, second):
    dx1, dy1 = first
    dx2, dy2 = second
    return dx1 * dy2 == dy1 * dx2`,englishPseudocode:{javascript:`FUNCTION check whether two directions are parallel
    Read the horizontal and vertical changes of both directions
    Cross-multiply horizontal change from the first with vertical change from the second
    Cross-multiply the other horizontal and vertical changes
    Report parallel directions when the two products agree`,python:`FUNCTION check whether two directions are parallel
    Read the horizontal and vertical changes of both directions
    Cross-multiply horizontal change from the first with vertical change from the second
    Cross-multiply the other horizontal and vertical changes
    Report parallel directions when the two products agree`},walkthrough:`1. Compare [1, 2] and [-2, -4].
2. The first cross product is 1 times -4, or -4.
3. The second is 2 times -2, also -4.
4. The directions point along the same line, so return true.`,pythonWalkthrough:`1. Compare [1, 2] and [-2, -4].
2. The first cross product is 1 times -4, or -4.
3. The second is 2 times -2, also -4.
4. The directions point along the same line, so return true.`,explanation:"For two vertical directions both products are zero. Directions with different slopes give unequal products.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first = [1, 2]
second = [-2, -4]
Output = true`}],n=[{args:[[1,2],[-2,-4]],want:!0},{args:[[0,2],[0,-1]],want:!0},{args:[[2,1],[1,2]],want:!1}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
