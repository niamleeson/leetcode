const e=`You have already counted neg negative and pos positive readings. Return the updated pair after reading x. A zero belongs to neither group.

**Examples**

\`\`\`text
neg = 2
pos = 1
x = 0
Output = [2, 1]
\`\`\`

\`\`\`text
neg = 2
pos = 1
x = -5
Output = [3, 1]
\`\`\``,t=[{title:"Update two sign counts",intuition:"Each reading belongs to at most one of the two groups.",approach:"Compare the reading with zero. Increase the matching counter and return both counters.",hints:["Which count changes when the reading is zero?"],code:`function solve(neg, pos, x) {
    if (x < 0) neg++;
    if (x > 0) pos++;
    return [neg, pos];
}`,pythonCode:`def solve(neg, pos, x):
    if x < 0:
        neg += 1
    if x > 0:
        pos += 1
    return [neg, pos]`,englishPseudocode:{javascript:`FUNCTION update two sign counts
    If the reading is negative, count one more negative
    If the reading is positive, count one more positive
    Return the two tallies`,python:`FUNCTION update two sign counts
    If the reading is negative, count one more negative
    If the reading is positive, count one more positive
    Return the two tallies`},explanation:"Separate comparisons preserve both counts when the reading is zero. The output order always puts the negative count first.",walkthrough:"Start with two negatives and one positive. Reading zero satisfies neither test. Both totals stay the same, so return [2,1].",pythonWalkthrough:"Start with two negatives and one positive. Reading zero satisfies neither test. Both totals stay the same, so return [2,1].",example:`neg = 2
pos = 1
x = 0
Output = [2, 1]`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],n=[{args:[2,1,0],want:[2,1]},{args:[2,1,-5],want:[3,1]},{args:[0,2,4],want:[0,3]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
