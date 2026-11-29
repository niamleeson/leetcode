const e=`Two nonempty sorted arrays each have an unmerged tail. Return the larger of their last values, which belongs in the last open position of their merge.

**Examples**

\`\`\`text
first = [1, 8]
second = [2, 4]
Output = 8
\`\`\`

\`\`\`text
first = [3]
second = [6]
Output = 6
\`\`\``,t=[{title:"Choose the next value from the back",intuition:"Each sorted input keeps its largest remaining value at the back. One of these two values must finish the merge.",approach:"Read the last remaining value from each source. Return that value.",hints:["Could a value earlier in either sorted input exceed its own last value?"],code:`function solve(first, second) {
    return Math.max(first.at(-1), second.at(-1));
}`,pythonCode:`def solve(first, second):
    return max(first[-1], second[-1])`,englishPseudocode:{javascript:`FUNCTION choose the next value from the back
    Read the last remaining value from each source
    Choose the larger one for the final open position
    Return that value`,python:`FUNCTION choose the next value from the back
    Read the last remaining value from each source
    Choose the larger one for the final open position
    Return that value`},walkthrough:`The last values in [1, 8] and [2, 4] are 8 and 4.
Select 8 for the final open position.
Return 8.`,pythonWalkthrough:`The last values in [1, 8] and [2, 4] are 8 and 4.
Select 8 for the final open position.
Return 8.`,explanation:"When the first array has spare space at the end, filling that space first protects its unread entries.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first = [1, 8]
second = [2, 4]
Output = 8`}],n=[{args:[[1,8],[2,4]],want:8},{args:[[3],[6]],want:6}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
