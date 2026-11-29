const e=`Two nonempty sorted chains have head values left and right. Return the name of the chain to take from next, preferring the left chain on ties.

**Examples**

\`\`\`text
left = 3
right = 5
Output = "left"
\`\`\`

\`\`\`text
left = 3
right = 3
Output = "left"
\`\`\`

\`\`\`text
left = 7
right = 5
Output = "right"
\`\`\``,t=[{title:"Choose the next merge node",intuition:"Each sorted chain exposes its smallest remaining value at the head.",approach:"Pick the smaller head and leave the other head available for the next comparison.",hints:["Can a later node be smaller than its own head?"],code:`function solve(left, right) {
    if (left <= right) {
        return "left";
    }
    return "right";
}`,pythonCode:`def solve(left, right):
    if left <= right:
        return "left"
    return "right"`,englishPseudocode:{javascript:`FUNCTION select the next head
    Compare the two smallest unused values
    Choose the left chain on equality or when smaller
    Otherwise choose the right chain`,python:`FUNCTION select the next head
    Compare the two smallest unused values
    Choose the left chain on equality or when smaller
    Otherwise choose the right chain`},walkthrough:`1. The current heads are 3 and 5.
2. Three is the smaller unused value, so attach from the left chain.
3. Return left.`,pythonWalkthrough:`1. The current heads are 3 and 5.
2. Three is the smaller unused value, so attach from the left chain.
3. Return left.`,explanation:"Once either chain runs out, the whole remaining chain can be attached.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = 3
right = 5
Output = "left"`}],n=[{args:[3,5],want:"left"},{args:[3,3],want:"left"},{args:[7,5],want:"right"}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
