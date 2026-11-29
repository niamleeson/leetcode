const t=`Two sorted lists have lengths a and b. The left half of their combined order should contain the middle element when the total is odd. If x entries come from the first list, how many must come from the second? Assume the proposed split is feasible.

**Examples**

\`\`\`text
a = 2
b = 3
x = 1
Output = 2
\`\`\`

\`\`\`text
a = 2
b = 2
x = 2
Output = 0
\`\`\``,e=[{title:"Count the left half of two lists",intuition:"The combined left half has a fixed size regardless of which list supplies each element.",approach:"Compute the target left size and subtract the first cut.",hints:["Try distributing three seats between two lists."],code:`function solve(a, b, x) {
    return (Math.floor(((a + b) + 1) / (2))) - x;
}`,pythonCode:`def solve(a, b, x):
    return (a + b + 1) // 2 - x`,englishPseudocode:{javascript:`FUNCTION find the companion cut
    Give the combined left half the extra slot for an odd total
    Subtract the entries supplied by the first list
    Return how many the second list must supply`,python:`FUNCTION find the companion cut
    Give the combined left half the extra slot for an odd total
    Subtract the entries supplied by the first list
    Return how many the second list must supply`},walkthrough:`1. Lists of lengths 2 and 3 contain five numbers.
2. The left group needs three numbers. The first list supplies one.
3. Return 2 for the second list.`,pythonWalkthrough:`1. Lists of lengths 2 and 3 contain five numbers.
2. The left group needs three numbers. The first list supplies one.
3. Return 2 for the second list.`,explanation:"Changing the first cut by one moves the second cut one slot in the opposite direction.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 2
b = 3
x = 1
Output = 2`}],n=[{args:[2,3,1],want:2},{args:[2,2,2],want:0}],s={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,s as default,t as descriptionMarkdown,e as solutions};
