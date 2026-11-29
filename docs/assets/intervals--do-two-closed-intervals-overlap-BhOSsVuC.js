const e=`Two closed intervals are given in order of starting time. Return whether they share any point.

**Examples**

\`\`\`text
first = [1, 3]
second = [3, 7]
Output = true
\`\`\`

\`\`\`text
first = [1, 3]
second = [4, 5]
Output = false
\`\`\``,t=[{title:"Do two closed intervals overlap?",intuition:"Only a gap after the first interval can separate the pair.",approach:"Read the end of the earlier interval. Return whether the later interval begins before or at that end.",hints:["Starting times are already sorted."],code:`function solve(first, second) {
    return second[0] <= first[1];
}`,pythonCode:`def solve(first, second):
    return second[0] <= first[1]`,englishPseudocode:{javascript:`FUNCTION Do two closed intervals overlap?
    Read the end of the earlier interval.
    Return whether the later interval begins before or at that end.`,python:`FUNCTION Do two closed intervals overlap?
    Read the end of the earlier interval.
    Return whether the later interval begins before or at that end.`},walkthrough:`[1, 3] followed by [3, 7] shares the point 3.
The later start reaches the earlier end, so return true.`,pythonWalkthrough:`[1, 3] followed by [3, 7] shares the point 3.
The later start reaches the earlier end, so return true.`,explanation:"The later interval cannot end before the earlier start. One comparison decides whether there is a gap.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first = [1, 3]
second = [3, 7]
Output = true`}],r=[{args:[[1,3],[3,7]],want:!0},{args:[[1,3],[4,5]],want:!1}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
