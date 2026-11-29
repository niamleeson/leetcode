const t=`A runs from 1 to 3. Decide whether B can start at 2, then whether it can start at 3. A job may start the instant another ends.

end is the end time of job A. nextStart is the start time of job B.

**Examples**

\`\`\`text
end = 3
nextStart = 2
Output = false
\`\`\`

\`\`\`text
end = 3
nextStart = 3
Output = true
\`\`\``,e=[{title:"Do two jobs fit?",intuition:"Two jobs can touch at an endpoint because the finishing time is already free for the next job.",approach:"Compare the end of the first job with the start of the next.",hints:["Touching at an endpoint leaves the second job free to begin."],code:`function solve(end, nextStart) {
    return nextStart >= end;
}`,pythonCode:`def solve(end, nextStart):
    return nextStart >= end`,englishPseudocode:{javascript:`FUNCTION do two jobs fit?
    Compare the next start with the current finish
    Return whether the start is at or after the finish`,python:`FUNCTION do two jobs fit?
    Compare the next start with the current finish
    Return whether the start is at or after the finish`},walkthrough:`A ends at 3.
B starts at 2.
The hour from 2 to 3 overlaps, so return false.
A start at 3 instead is legal.`,pythonWalkthrough:`A ends at 3.
B starts at 2.
The hour from 2 to 3 overlaps, so return false.
A start at 3 instead is legal.`,explanation:"A job may start at the exact instant the previous one ends, so an equality is compatible.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`end = 3
nextStart = 2
Output = false`}],n=[{args:[3,2],want:!1},{args:[3,3],want:!0}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
