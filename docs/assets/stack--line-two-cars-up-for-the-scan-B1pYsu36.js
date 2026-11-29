const t=`Cars start at two different positions and each has its own speed. Given [position,speed] for each, return both pairs ordered nearest to a target lying beyond both cars first.

**Examples**

\`\`\`text
a = [2, 6]
b = [7, 1]
Output = [[7, 1], [2, 6]]
\`\`\`

\`\`\`text
a = [9, 3]
b = [4, 5]
Output = [[9, 3], [4, 5]]
\`\`\``,e=[{title:"Line two cars up for the scan",intuition:"Distance to the target determines scan order; speed remains attached to its car for the arrival-time calculation.",approach:"Compare only positions, then move the entire corresponding pairs.",hints:["Which car is physically ahead before either starts moving?"],code:`function solve(a, b) {
    if (a[0] > b[0]) {
        return [a, b];
    }
    return [b, a];
}`,pythonCode:`def solve(a, b):
    if a[0] > b[0]:
        return [a,b]
    return [b,a]`,englishPseudocode:{javascript:`FUNCTION order two cars for comparison
    Compare their starting positions
    Place the car with the larger position first because it starts closer to the target
    Return each position together with its own speed`,python:`FUNCTION order two cars for comparison
    Compare their starting positions
    Place the car with the larger position first because it starts closer to the target
    Return each position together with its own speed`},walkthrough:`1. Cars [2,6] and [7,1] head toward a target beyond 7.
2. Position 7 starts in front even though its speed is smaller.
3. Return [[7,1],[2,6]].`,pythonWalkthrough:`1. Cars [2,6] and [7,1] head toward a target beyond 7.
2. Position 7 starts in front even though its speed is smaller.
3. Return [[7,1],[2,6]].`,explanation:"With more cars, sorting pairs by position descending applies this same front-to-back order.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = [2, 6]
b = [7, 1]
Output = [[7, 1], [2, 6]]`}],n=[{args:[[2,6],[7,1]],want:[[7,1],[2,6]]},{args:[[9,3],[4,5]],want:[[9,3],[4,5]]}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
