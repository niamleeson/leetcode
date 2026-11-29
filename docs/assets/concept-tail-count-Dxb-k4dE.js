const t=`Labels run from 1 to n. Return how many labels are at least start. Both inputs are positive integers no larger than 10,000.

**Examples**

\`\`\`text
n = 8
start = 6
Output = 3
\`\`\`

\`\`\`text
n = 4
start = 5
Output = 0
\`\`\``,e=[{title:"Count labels at or above a threshold",intuition:"The threshold is the first label to count. If it lies past the end, there are no labels left to count.",approach:"Check first whether the threshold is beyond the final label. Otherwise count the inclusive interval from the threshold to the last label.",hints:["When the threshold is exactly n, how many labels remain?"],code:`function solve(n, start) {
    if (start > n) return 0;
    return n - start + 1;
}`,pythonCode:`def solve(n, start):
    if start > n:
        return 0
    return n - start + 1`,englishPseudocode:{javascript:`FUNCTION count labels at or above a threshold
    If the first counted label lies beyond the final label, return zero
    Otherwise count both endpoints and every label between them
    Return that count`,python:`FUNCTION count labels at or above a threshold
    If the first counted label lies beyond the final label, return zero
    Otherwise count both endpoints and every label between them
    Return that count`},walkthrough:`The labels end at 8 and counting starts at 6.
The labels 6, 7 and 8 all count. Return 3.`,pythonWalkthrough:`The labels end at 8 and counting starts at 6.
The labels 6, 7 and 8 all count. Return 3.`,explanation:"Counting both ends makes a threshold equal to the final label contribute exactly one.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`n = 8
start = 6
Output = 3`}],n=[{args:[8,6],want:3},{args:[4,5],want:0},{args:[5,5],want:1}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
