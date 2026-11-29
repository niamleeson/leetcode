const e=`A strictly increasing streak ending at the previous reading has positive length length. Given the previous reading and the new reading, return the length of the increasing streak ending at the new one.

**Examples**

\`\`\`text
length = 2
previous = 5
current = 8
Output = 3
\`\`\`

\`\`\`text
length = 4
previous = 5
current = 5
Output = 1
\`\`\``,n=[{title:"Extend one increasing streak",intuition:"A larger reading extends every entry in the existing run. Any other reading starts a fresh run of length one.",hints:["Does an equal reading continue a strictly increasing streak?"],approach:"Look only at the boundary between the old run and the new value.",explanation:"The last pair determines whether the entire old increasing run remains eligible.",code:`function solve(length, previous, current) {
    if (current > previous) return length + 1;
    return 1;
}`,pythonCode:`def solve(length, previous, current):
    if current > previous:
        return length + 1
    return 1`,englishPseudocode:{javascript:`FUNCTION extend one increasing streak
    If the new reading is larger than the previous one:
        Extend the old run by this reading.
    Otherwise start a run containing only the new reading.`,python:`FUNCTION extend one increasing streak
    If the new reading is larger than the previous one:
        Extend the old run by this reading.
    Otherwise start a run containing only the new reading.`},walkthrough:`The previous run contains 2 readings and ends at 5.
The arriving value 8 is larger. Add one to the run length. Return 3.`,pythonWalkthrough:`The previous run contains 2 readings and ends at 5.
The arriving value 8 is larger. Add one to the run length. Return 3.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`length = 2
previous = 5
current = 8
Output = 3`}],t=[{args:[2,5,8],want:3},{args:[4,5,5],want:1},{args:[1,9,3],want:1}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
