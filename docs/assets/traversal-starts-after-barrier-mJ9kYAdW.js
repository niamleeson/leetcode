const t=`bad is the last forbidden index. endStart is the latest possible start that still includes both required values. Either marker may be -1. Return how many starts remain.

**Examples**

\`\`\`text
bad = 1
endStart = 4
Output = 3
\`\`\`

\`\`\`text
bad = 3
endStart = 1
Output = 0
\`\`\``,e=[{title:"Count starts between a barrier and a required hit",intuition:"A valid start is strictly after the forbidden value and at most the required hit. Those endpoints have different inclusion rules.",approach:"Count indices strictly beyond the barrier and through the latest allowed start. Return zero if the interval is empty.",hints:["Which endpoint is excluded and which is included?"],code:`function solve(bad, endStart) {
    if (endStart <= bad) return 0;
    return endStart - bad;
}`,pythonCode:`def solve(bad, endStart):
    if endStart <= bad:
        return 0
    return endStart - bad`,englishPseudocode:{javascript:`FUNCTION count starts between a barrier and a required hit
    If the latest permitted start is at or before the barrier, return zero
    Otherwise count from the position after the barrier through the latest permitted start`,python:`FUNCTION count starts between a barrier and a required hit
    If the latest permitted start is at or before the barrier, return zero
    Otherwise count from the position after the barrier through the latest permitted start`},explanation:"The first candidate is one after the barrier. Including the last candidate cancels that one-position shift when computing the count.",walkthrough:"With bad=1 and endStart=4, start 1 is forbidden. Starts 2,3,4 work. Return 3.",pythonWalkthrough:"With bad=1 and endStart=4, start 1 is forbidden. Starts 2,3,4 work. Return 3.",example:`bad = 1
endStart = 4
Output = 3`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],r=[{args:[1,4],want:3},{args:[3,1],want:0},{args:[-1,0],want:1},{args:[2,2],want:0}],a={descriptionMarkdown:t,solutions:e,cases:r};export{r as cases,a as default,t as descriptionMarkdown,e as solutions};
