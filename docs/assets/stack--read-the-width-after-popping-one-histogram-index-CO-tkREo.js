const e=`A strictly shorter bar arrives at right after a candidate bar has been popped from an index stack. The new stack top is left, or −1 if the stack emptied. Return the width assigned to this popped bar in this pass. Equal-height bars may remain on the stack.

**Examples**

\`\`\`text
left = 0
right = 2
Output = 1
\`\`\`

\`\`\`text
left = -1
right = 2
Output = 2
\`\`\`

\`\`\`text
left = 2
right = 5
Output = 2
\`\`\``,t=[{title:"Read the width after popping one histogram index",intuition:"The new stack top marks a boundary for this popped entry even when it holds an equal-height bar. An older equal entry can later receive the wider rectangle.",approach:"Count the span between the post-pop top and the incoming position.",hints:["Read the top after the pop, not the popped index."],code:`function solve(left, right) {
    return (right - left) - 1;
}`,pythonCode:`def solve(left, right):
    return right-left-1`,englishPseudocode:{javascript:`FUNCTION measure from the remaining stack top
    Treat the new top as the excluded left edge for this pop
    Treat the current incoming index as the excluded right edge
    Return the number of slots strictly between those edges`,python:`FUNCTION measure from the remaining stack top
    Treat the new top as the excluded left edge for this pop
    Treat the current incoming index as the excluded right edge
    Return the number of slots strictly between those edges`},walkthrough:`1. Two height-2 bars occupy slots 0 and 1. A zero arrives at slot 2.
2. Pop index 1 first; index 0 is still present as the left edge.
3. Only slot 1 counts for this pop. Return width 1.`,pythonWalkthrough:`1. Two height-2 bars occupy slots 0 and 1. A zero arrives at slot 2.
2. Pop index 1 first; index 0 is still present as the left edge.
3. Only slot 1 counts for this pop. Return width 1.`,explanation:"For an empty stack the imaginary left edge is −1, so the width becomes the entire processed prefix. Python’s histogram solution uses this index representation.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = 0
right = 2
Output = 1`}],n=[{args:[0,2],want:1},{args:[-1,2],want:2},{args:[2,5],want:2}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
