const e=`The effort so far is the largest absolute height change along a route. Move from height a to height b and return the new effort.

**Examples**

\`\`\`text
effort = 3
a = 9
b = 4
Output = 5
\`\`\`

\`\`\`text
effort = 7
a = 5
b = 6
Output = 7
\`\`\``,t=[{title:"Extend a path by one height change",intuition:"A route’s steepest step is either its earlier steepest step or the newly added one.",approach:"Measure the new jump and retain the larger difficulty.",hints:["Does the total climb matter when only the steepest individual step is scored?"],code:`function solve(effort, a, b) {
    return Math.max(effort, Math.abs(a - b));
}`,pythonCode:`def solve(effort, a, b):
    return max(effort, abs(a - b))`,englishPseudocode:{javascript:`FUNCTION extend a path by one height change
    Find the absolute difference between the two heights
    Return the larger of this jump and the effort already incurred`,python:`FUNCTION extend a path by one height change
    Find the absolute difference between the two heights
    Return the larger of this jump and the effort already incurred`},walkthrough:`Prior effort 3, move from height 9 to 4.
The new jump is 5.
The largest jump is now 5.`,pythonWalkthrough:`Prior effort 3, move from height 9 to 4.
The new jump is 5.
The largest jump is now 5.`,explanation:"Across multiple routes, minimize this maximum. Appending any jump leaves the path effort unchanged or increases it, preserving best-first exploration.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`effort = 3
a = 9
b = 4
Output = 5`}],n=[{args:[3,9,4],want:5},{args:[7,5,6],want:7}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
