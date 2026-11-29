const e=`Given positive travel times to the same target for an ahead car and a behind car, return whether the behind car joins the ahead car by the target. Cars cannot pass and equal arrival times count as joining.

**Examples**

\`\`\`text
ahead_time = 4
behind_time = 3
Output = true
\`\`\`

\`\`\`text
ahead_time = 4
behind_time = 6
Output = false
\`\`\`

\`\`\`text
ahead_time = 3
behind_time = 3
Output = true
\`\`\``,t=[{title:"Decide whether two cars become one fleet",intuition:"A car starting behind can catch the car ahead only if its unimpeded arrival would be earlier or equal.",approach:"Compare the free-travel arrival times.",hints:["The relative arrival times already account for the cars’ different starting positions."],code:`function solve(aheadTime, behindTime) {
    return behindTime <= aheadTime;
}`,pythonCode:`def solve(ahead_time, behind_time):
    return behind_time <= ahead_time`,englishPseudocode:{javascript:`FUNCTION decide whether two cars become one fleet
    Compare the free-travel arrival times
    Return true when the behind car can catch the ahead car by the target`,python:`FUNCTION decide whether two cars become one fleet
    Compare the free-travel arrival times
    Return true when the behind car can catch the ahead car by the target`},walkthrough:`The car ahead would arrive in 4 hours.
The car behind would arrive in 3 hours if it could pass. It must catch up along the way.
Return true.`,pythonWalkthrough:`The car ahead would arrive in 4 hours.
The car behind would arrive in 3 hours if it could pass. It must catch up along the way.
Return true.`,explanation:"Cars are processed from closest to the target outward. A joining car adopts the fleet’s slower arrival time.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`ahead_time = 4
behind_time = 3
Output = true`}],a=[{args:[4,3],want:!0},{args:[4,6],want:!1},{args:[3,3],want:!0}],r={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,r as default,e as descriptionMarkdown,t as solutions};
