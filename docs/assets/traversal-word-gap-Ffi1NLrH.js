const e=`a and b are the latest indices for two distinct words. A value of -1 means unseen. Return their distance, or -1 if no pair exists yet.

**Examples**

\`\`\`text
a = 0
b = 3
Output = 3
\`\`\`

\`\`\`text
a = 4
b = 1
Output = 3
\`\`\``,t=[{title:"Measure a gap after both words appear",intuition:"A gap needs two observations. Absolute distance is independent of which word came first.",approach:"Check both markers before comparing them. For two real positions, return their absolute difference.",hints:["Is index zero a missing position?"],code:`function solve(a, b) {
    if (a === -1 || b === -1) return -1;
    return Math.abs(a - b);
}`,pythonCode:`def solve(a, b):
    if a == -1 or b == -1:
        return -1
    return abs(a - b)`,englishPseudocode:{javascript:`FUNCTION measure a gap after both words appear
    If either word is unseen, report that the gap is unavailable
    Otherwise return the distance between the two recorded slots`,python:`FUNCTION measure a gap after both words appear
    If either word is unseen, report that the gap is unavailable
    Otherwise return the distance between the two recorded slots`},explanation:"The absolute difference counts the index steps between the words in either order. A missing marker represents no word and cannot be used to measure distance.",walkthrough:"For a=0 and b=3 both positions exist. Count three moves from slot 0 to slot 3. Return 3.",pythonWalkthrough:"For a=0 and b=3 both positions exist. Count three moves from slot 0 to slot 3. Return 3.",example:`a = 0
b = 3
Output = 3`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],n=[{args:[0,3],want:3},{args:[4,1],want:3},{args:[-1,2],want:-1}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
