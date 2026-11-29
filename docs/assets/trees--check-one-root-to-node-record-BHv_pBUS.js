const e=`A node is good when no earlier value on its root-to-node path is larger. Given the previous maximum and current value, return [is good, new maximum].

**Examples**

\`\`\`text
previousMax = 4
value = 4
Output = [true, 4]
\`\`\`

\`\`\`text
previousMax = 7
value = 3
Output = [false, 7]
\`\`\`

\`\`\`text
previousMax = 2
value = 6
Output = [true, 6]
\`\`\``,a=[{title:"Check one root-to-node record",intuition:"Only ancestor values on this particular path can disqualify the node.",approach:"Test the node against the incoming maximum and pass an updated record to its children.",hints:["A sibling’s maximum never belongs on the current path."],code:`function solve(previousMax, value) {
    return [value >= previousMax, Math.max(previousMax, value)];
}`,pythonCode:`def solve(previousMax, value):
    return [value >= previousMax, max(previousMax,value)]`,englishPseudocode:{javascript:`FUNCTION extend a path record
    Compare the node with the largest ancestor value
    Treat equality as good
    Carry the larger of the old record and the node value onward`,python:`FUNCTION extend a path record
    Compare the node with the largest ancestor value
    Treat equality as good
    Carry the larger of the old record and the node value onward`},walkthrough:`1. Previous maximum 4 meets value 4.
2. No earlier value exceeds it, so the node is good.
3. The running maximum stays 4. Return [true,4].`,pythonWalkthrough:`1. Previous maximum 4 meets value 4.
2. No earlier value exceeds it, so the node is good.
3. The running maximum stays 4. Return [true,4].`,explanation:"Each child gets its own path context even when one sibling later finds a larger value.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`previousMax = 4
value = 4
Output = [true, 4]`}],n=[{args:[4,4],want:[!0,4]},{args:[7,3],want:[!1,7]},{args:[2,6],want:[!0,6]}],t={descriptionMarkdown:e,solutions:a,cases:n};export{n as cases,t as default,e as descriptionMarkdown,a as solutions};
