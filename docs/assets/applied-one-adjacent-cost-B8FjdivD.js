const e=`A dial is on a straight number line. Given two successive positions, return the number of unit steps needed to travel between them.

**Examples**

\`\`\`text
a = 6
b = 2
Output = 4
\`\`\`

\`\`\`text
a = 3
b = 3
Output = 0
\`\`\``,t=[{title:"Measure one move between adjacent readings",intuition:"Unit steps measure the gap regardless of which direction the dial moved.",approach:"Measure the distance between the two positions and return its nonnegative size.",hints:["What should a backward move of four positions cost?"],code:`function solve(a, b) {
    return Math.abs(b - a);
}`,pythonCode:`def solve(a, b):
    return abs(b - a)`,englishPseudocode:{javascript:`FUNCTION Measure one move between adjacent readings with a, b
    Measure the distance between the two positions and return its nonnegative size.`,python:`FUNCTION Measure one move between adjacent readings with a, b
    Measure the distance between the two positions and return its nonnegative size.`},walkthrough:`1. Moving from 6 down to 2 crosses four unit gaps.
2. The direction is backward but the distance is positive. Return 4.`,pythonWalkthrough:`1. Moving from 6 down to 2 crosses four unit gaps.
2. The direction is backward but the distance is positive. Return 4.`,explanation:"The absolute difference measures a single adjacent transition.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 6
b = 2
Output = 4`}],n=[{args:[6,2],want:4},{args:[3,3],want:0},{args:[-2,1],want:3}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
