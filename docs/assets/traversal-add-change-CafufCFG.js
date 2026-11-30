const e=`A counter starts at value. A change can be positive, zero or negative. Return the reading after applying it once.

**Examples**

\`\`\`text
value = 5
change = -2
Output = 3
\`\`\`

\`\`\`text
value = 0
change = 4
Output = 4
\`\`\``,n=[{title:"Apply one change to a reading",intuition:"A signed change tells you how far to move from the starting reading.",approach:"Start with the current reading and add the supplied change once.",hints:["Which direction does a negative change move the reading?"],code:`function solve(value, change) {
    return value + change;
}`,pythonCode:`def solve(value, change):
    return value + change`,englishPseudocode:{javascript:`FUNCTION apply one change to a reading
    Return the old reading plus the signed change`,python:`FUNCTION apply one change to a reading
    Return the old reading plus the signed change`},explanation:"A negative change moves the reading down by its magnitude. A zero change leaves the original reading as the answer.",walkthrough:"Start at 5. A change of −2 moves left two places, from 5 to 4 to 3. Return 3.",pythonWalkthrough:"Start at 5. A change of −2 moves left two places, from 5 to 4 to 3. Return 3.",example:`value = 5
change = -2
Output = 3`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],a=[{args:[5,-2],want:3},{args:[0,4],want:4},{args:[-3,0],want:-3}],t={descriptionMarkdown:e,solutions:n,cases:a};export{a as cases,t as default,e as descriptionMarkdown,n as solutions};
