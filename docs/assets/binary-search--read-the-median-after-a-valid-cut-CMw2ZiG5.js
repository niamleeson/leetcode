const e=`The combined sorted order is correctly partitioned. You have the greatest value on the left and the least on the right, whose value can be null when empty. Return the median. The nonempty combined list puts its extra item on the left when odd.

**Examples**

\`\`\`text
leftMax = 3
rightMin = 4
odd = false
Output = 3.5
\`\`\`

\`\`\`text
leftMax = 3
rightMin = 4
odd = true
Output = 3
\`\`\``,t=[{title:"Read the median after a valid cut",intuition:"An odd list has one middle item at the end of the left half. An even list has two middle items across the cut.",approach:"Choose the single boundary value or the average of the two according to total parity.",hints:["On which side did the extra item go?"],code:`function solve(leftMax, rightMin, odd) {
    if (odd) return leftMax;
    return (leftMax + rightMin) / 2;
}`,pythonCode:`def solve(leftMax, rightMin, odd):
    if odd:
        return leftMax
    return (leftMax + rightMin) / 2`,englishPseudocode:{javascript:`FUNCTION read the median after a valid cut
    When the total is odd:
        Return the largest value on the left
    Otherwise average the neighbors immediately across the cut and return that mean`,python:`FUNCTION read the median after a valid cut
    When the total is odd:
        Return the largest value on the left
    Otherwise average the neighbors immediately across the cut and return that mean`},walkthrough:`1. The partition is [1,3] 
2.  [4,8]. The supplied boundary values are 3 and 4.
3. There are four items, so both boundary values share the middle.
4. Return their average, 3.5.`,pythonWalkthrough:`1. The partition is [1,3] 
2.  [4,8]. The supplied boundary values are 3 and 4.
3. There are four items, so both boundary values share the middle.
4. Return their average, 3.5.`,explanation:"Once a valid cut is found, no other element can lie closer to the middle.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`leftMax = 3
rightMin = 4
odd = false
Output = 3.5`}],n=[{args:[3,4,!1],want:3.5},{args:[3,4,!0],want:3},{args:[7,null,!0],want:7}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
