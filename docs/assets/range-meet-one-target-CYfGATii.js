const e=`Return true if a shift of hours hours meets a goal of at least target hours; otherwise return false. Equality counts.

**Examples**

\`\`\`text
hours = 5
target = 5
Output = true
\`\`\`

\`\`\`text
hours = 4
target = 5
Output = false
\`\`\``,t=[{title:"Does one shift meet the target?",intuition:"At least includes the exact threshold.",hints:["Does a five-hour shift meet a five-hour goal?"],approach:"Compare the shift with the inclusive threshold.",code:`function solve(hours, target) {
    return hours >= target;
}`,pythonCode:`def solve(hours, target):
    return hours >= target`,englishPseudocode:{javascript:`FUNCTION check a shift
    Return whether the shift reached or exceeded the goal`,python:`FUNCTION check a shift
    Return whether the shift reached or exceeded the goal`},walkthrough:"Compare 5 hours with a target of 5. The two are equal, so this employee qualifies. Return true.",pythonWalkthrough:"Compare 5 hours with a target of 5. The two are equal, so this employee qualifies. Return true.",explanation:"The same test covers both strictly more hours and equality.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`hours = 5
target = 5
Output = true`}],r=[{args:[5,5],want:!0},{args:[4,5],want:!1},{args:[6,5],want:!0}],a={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,a as default,e as descriptionMarkdown,t as solutions};
