const e=`Two overlapping closed intervals arrive in increasing start order. Return their union as one interval.

**Examples**

\`\`\`text
first = [1, 8]
second = [2, 4]
Output = [1, 8]
\`\`\`

\`\`\`text
first = [1, 3]
second = [2, 5]
Output = [1, 5]
\`\`\``,t=[{title:"Merge a contained interval",intuition:"The earlier start sets the left edge. Either interval can set the right edge.",approach:"Keep the earliest starting point. Return it together with the farther ending point.",hints:["The second interval can be shorter than the first."],code:`function solve(first, second) {
    return [first[0], Math.max(first[1], second[1])];
}`,pythonCode:`def solve(first, second):
    return [first[0], max(first[1], second[1])]`,englishPseudocode:{javascript:`FUNCTION Merge a contained interval
    Keep the earliest starting point.
    Return it together with the farther ending point.`,python:`FUNCTION Merge a contained interval
    Keep the earliest starting point.
    Return it together with the farther ending point.`},walkthrough:`[1, 8] already covers [2, 4].
Taking the farther end keeps 8. The answer is [1, 8].`,pythonWalkthrough:`[1, 8] already covers [2, 4].
Taking the farther end keeps 8. The answer is [1, 8].`,explanation:"Taking the maximum handles containment as well as a partial overlap.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first = [1, 8]
second = [2, 4]
Output = [1, 8]`}],n=[{args:[[1,8],[2,4]],want:[1,8]},{args:[[1,3],[2,5]],want:[1,5]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
