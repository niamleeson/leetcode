const e=`Return the two neighboring integer values in ascending order, using at most one exchange.

**Examples**

\`\`\`text
left = 7
right = 3
Output = [3, 7]
\`\`\`

\`\`\`text
left = 2
right = 2
Output = [2, 2]
\`\`\``,r=[{args:[7,3],want:[3,7]},{args:[2,2],want:[2,2]}],n=[{title:"Order one neighboring pair",intuition:"The larger value belongs at the right end of a sorted pair.",approach:"If the left value is larger, return the pair in reversed order. Otherwise return the pair in its original order.",hints:["Should an already ordered pair change?"],code:`function solve(left, right) {
    if ((left > right)) {
        return [right, left];
    }
    return [left, right];
}`,pythonCode:`def solve(left, right):
    if left > right:
        return [right, left]
    return [left, right]`,englishPseudocode:{javascript:`FUNCTION order one neighboring pair
    If the left value is larger, return the pair in reversed order
    Otherwise return the pair in its original order`,python:`FUNCTION order one neighboring pair
    If the left value is larger, return the pair in reversed order
    Otherwise return the pair in its original order`},walkthrough:`1. For neighbors 7 and 3 the left value is larger.
2. Exchange them and return [3,7].`,pythonWalkthrough:`1. For neighbors 7 and 3 the left value is larger.
2. Exchange them and return [3,7].`,explanation:"Repeating this same comparison on consecutive neighbors moves a largest value to the end of a pass.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = 7
right = 3
Output = [3, 7]`}],t={descriptionMarkdown:e,cases:r,solutions:n};export{r as cases,t as default,e as descriptionMarkdown,n as solutions};
