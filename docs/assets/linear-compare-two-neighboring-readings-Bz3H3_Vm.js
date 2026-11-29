const e=`Two consecutive integer readings are given in time order. Return "up", "down", or "same" for the change.

**Examples**

\`\`\`text
before = 7
after = 4
Output = "down"
\`\`\`

\`\`\`text
before = 2
after = 2
Output = "same"
\`\`\``,n=[{title:"Compare two neighboring readings",intuition:"Only the order of the two values matters.",approach:"Compare the later reading with the earlier one and name its direction.",hints:["What should happen when the two readings tie?"],code:`function solve(before, after) {
    if (after > before) return "up";
    if (after < before) return "down";
    return "same";
}`,pythonCode:`def solve(before, after):
    if after > before:
        return "up"
    if after < before:
        return "down"
    return "same"`,englishPseudocode:{javascript:`FUNCTION compare two neighboring readings
    If the second reading is larger, report a rise
    If it is smaller, report a fall
    Otherwise report no change`,python:`FUNCTION compare two neighboring readings
    If the second reading is larger, report a rise
    If it is smaller, report a fall
    Otherwise report no change`},walkthrough:`1. The readings are 7 then 4.
2. Four is below seven.
3. Return 'down'.`,pythonWalkthrough:`1. The readings are 7 then 4.
2. Four is below seven.
3. Return 'down'.`,explanation:"An adjacent pair describes one local change, independently of earlier readings.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`before = 7
after = 4
Output = "down"`}],r=[{args:[7,4],want:"down"},{args:[2,2],want:"same"},{args:[-3,0],want:"up"}],t={descriptionMarkdown:e,solutions:n,cases:r};export{r as cases,t as default,e as descriptionMarkdown,n as solutions};
