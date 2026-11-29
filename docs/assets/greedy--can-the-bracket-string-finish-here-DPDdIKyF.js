const e=`All prefixes were processed legally. At the end, every count from low through high is possible. Decide whether at least one interpretation closes all brackets. The range is nonempty and nonnegative.

**Examples**

\`\`\`text
low = 0
high = 2
Output = true
\`\`\`

\`\`\`text
low = 1
high = 2
Output = false
\`\`\`

\`\`\`text
low = 0
high = 0
Output = true
\`\`\``,n=[{title:"Can the bracket string finish here?",intuition:"One finished interpretation is enough. It has no unmatched openings.",approach:"Check whether zero belongs to the final range.",hints:["When the range is nonnegative, which endpoint could be zero?"],code:`function solve(low, high) {
    return low === 0;
}`,pythonCode:`def solve(low, high):
    return low == 0`,englishPseudocode:{javascript:`FUNCTION Can the bracket string finish here?
    Read the smallest possible number of unmatched openings.
    Return true if a complete interpretation can leave none.`,python:`FUNCTION Can the bracket string finish here?
    Read the smallest possible number of unmatched openings.
    Return true if a complete interpretation can leave none.`},walkthrough:`The final range [0, 2] allows zero, one or two outstanding openings.
Choose the interpretation with zero. Return true.`,pythonWalkthrough:`The final range [0, 2] allows zero, one or two outstanding openings.
Choose the interpretation with zero. Return true.`,explanation:"If even the smallest possible balance is positive, every interpretation leaves an opening unmatched.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`low = 0
high = 2
Output = true`}],t=[{args:[0,2],want:!0},{args:[1,2],want:!1},{args:[0,0],want:!0}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
