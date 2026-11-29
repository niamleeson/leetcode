const t=`Given a window sum, the value leaving its left end, and the value entering its right end, return the sum after shifting right by one position.

**Examples**

\`\`\`text
total = 9
outgoing = 3
incoming = 2
Output = 8
\`\`\`

\`\`\`text
total = 0
outgoing = -3
incoming = 4
Output = 7
\`\`\``,n=[{title:"Slide a window sum one place",intuition:"The overlapping values are already present in the old total. Only the two changed positions matter.",approach:"Remove the old left value from the sum. Return the updated total.",hints:["Which values are counted in one window but absent from the other?"],code:`function solve(total, outgoing, incoming) {
    return total - outgoing + incoming;
}`,pythonCode:`def solve(total, outgoing, incoming):
    return total - outgoing + incoming`,englishPseudocode:{javascript:`FUNCTION slide a window sum one place
    Remove the old left value from the sum
    Include the new right value
    Return the updated total`,python:`FUNCTION slide a window sum one place
    Remove the old left value from the sum
    Include the new right value
    Return the updated total`},walkthrough:`The window [3, 6] totals 9.
It loses 3, leaving 6, then gains 2.
The new window [6, 2] totals 8. Return 8.`,pythonWalkthrough:`The window [3, 6] totals 9.
It loses 3, leaving 6, then gains 2.
The new window [6, 2] totals 8. Return 8.`,explanation:"The update takes the same number of operations regardless of the width.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`total = 9
outgoing = 3
incoming = 2
Output = 8`}],e=[{args:[9,3,2],want:8},{args:[0,-3,4],want:7}],o={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,o as default,t as descriptionMarkdown,n as solutions};
