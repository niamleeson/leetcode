const e=`A target requires need copies of one letter, where need is positive. Before adding a new copy the window holds have copies. Return whether this addition newly satisfies that requirement.

**Examples**

\`\`\`text
have = 1
need = 2
Output = true
\`\`\`

\`\`\`text
have = 2
need = 2
Output = false
\`\`\`

\`\`\`text
have = 0
need = 2
Output = false
\`\`\``,t=[{title:"Recognize a newly satisfied letter",intuition:"A letter becomes satisfied exactly when its count reaches the threshold for the first time from below.",approach:"Include the new occurrence.",hints:["A letter that was already satisfied should not add another satisfied requirement."],code:`function solve(have, need) {
    return have + 1 === need;
}`,pythonCode:`def solve(have, need):
    return have + 1 == need`,englishPseudocode:{javascript:`FUNCTION recognize a newly satisfied letter
    Include the new occurrence
    Return true exactly when the resulting count equals the requirement`,python:`FUNCTION recognize a newly satisfied letter
    Include the new occurrence
    Return true exactly when the resulting count equals the requirement`},walkthrough:`Need 2 copies of A and have 1.
Adding A raises the count to 2, newly meeting the threshold.
Return true.`,pythonWalkthrough:`Need 2 copies of A and have 1.
Adding A raises the count to 2, newly meeting the threshold.
Return true.`,explanation:"Tracking how many distinct requirements are currently met avoids comparing every character count for each window.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`have = 1
need = 2
Output = true`}],n=[{args:[1,2],want:!0},{args:[2,2],want:!1},{args:[0,2],want:!1}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
