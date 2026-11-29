const e=`Two overlapping appointments conflict, and each is worth one booking. Return the end time that leaves the most room for later appointments.

**Examples**

\`\`\`text
endA = 7
endB = 4
Output = 4
\`\`\`

\`\`\`text
endA = 3
endB = 3
Output = 3
\`\`\``,n=[{title:"Keep the earlier finish",intuition:"Choosing the earlier finish keeps every future option available under the later finish.",approach:"Compare the two ending times. Return the earlier one.",hints:["Only the room available after this choice matters."],code:`function solve(endA, endB) {
    return Math.min(endA, endB);
}`,pythonCode:`def solve(endA, endB):
    return min(endA, endB)`,englishPseudocode:{javascript:`FUNCTION Keep the earlier finish
    Compare the two ending times.
    Return the earlier one.`,python:`FUNCTION Keep the earlier finish
    Compare the two ending times.
    Return the earlier one.`},walkthrough:`One appointment ends at 7 and the other at 4.
A job starting at 5 still fits if you keep 4.`,pythonWalkthrough:`One appointment ends at 7 and the other at 4.
A job starting at 5 still fits if you keep 4.`,explanation:"Replacing the later-finishing appointment with the earlier one cannot reduce the eventual count.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`endA = 7
endB = 4
Output = 4`}],t=[{args:[7,4],want:4},{args:[3,3],want:3}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
