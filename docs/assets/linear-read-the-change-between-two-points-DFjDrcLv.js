const e=`Points a and b each hold integer coordinates [x, y]. Return the horizontal and vertical changes when walking from a to b, in that order.

**Examples**

\`\`\`text
a = [3, 1]
b = [1, 4]
Output = [-2, 3]
\`\`\`

\`\`\`text
a = [2, 1]
b = [2, 4]
Output = [0, 3]
\`\`\``,n=[{title:"Read the change between two points",intuition:"A direction begins with two signed changes. Left and down moves have negative components.",approach:"Subtract the starting coordinate from the ending coordinate separately for each axis.",hints:["When moving straight up, which change must be zero?"],code:`function solve(a, b) {
    return [b[0] - a[0], b[1] - a[1]];
}`,pythonCode:`def solve(a, b):
    return [b[0] - a[0], b[1] - a[1]]`,englishPseudocode:{javascript:`FUNCTION read the change between two points
    Measure the signed horizontal change from the start to the end
    Measure the signed vertical change the same way
    Return the two changes in axis order`,python:`FUNCTION read the change between two points
    Measure the signed horizontal change from the start to the end
    Measure the signed vertical change the same way
    Return the two changes in axis order`},walkthrough:`1. Walk from [3, 1] to [1, 4].
2. Moving two units left gives a horizontal change of -2.
3. Moving three units up gives a vertical change of 3.
4. Return [-2, 3].`,pythonWalkthrough:`1. Walk from [3, 1] to [1, 4].
2. Moving two units left gives a horizontal change of -2.
3. Moving three units up gives a vertical change of 3.
4. Return [-2, 3].`,explanation:"Keeping the signs allows a later comparison to tell whether two movements lie along the same line.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = [3, 1]
b = [1, 4]
Output = [-2, 3]`}],t=[{args:[[3,1],[1,4]],want:[-2,3]},{args:[[2,1],[2,4]],want:[0,3]},{args:[[1,1],[1,1]],want:[0,0]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
