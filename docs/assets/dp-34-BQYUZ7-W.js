const e=`With [4, 5, 4], compare taking the middle house with taking both outside houses.

**Examples**

\`\`\`text
left = 4
middle = 5
right = 4
Output = 8
\`\`\`

\`\`\`text
left = 1
middle = 8
right = 2
Output = 8
\`\`\``,t=[{title:"Add a third house",intuition:"With three nonnegative houses, skipping the middle frees both outer houses. Taking the middle rules out both neighbors.",approach:"Compare the middle value with the sum of the two ends.",hints:["After taking the middle house, which other houses may still be taken?"],code:`function solve(left, middle, right) {
    return Math.max(middle, left + right);
}`,pythonCode:`def solve(left, middle, right):
    return max(middle, left + right)`,englishPseudocode:{javascript:`FUNCTION add a third house
    Find the amount available from the middle house
    Find the total available from both ends
    Return whichever legal choice pays more`,python:`FUNCTION add a third house
    Find the amount available from the middle house
    Find the total available from both ends
    Return whichever legal choice pays more`},walkthrough:`Taking the middle gives 5.
Taking both outside houses gives 4 + 4 = 8.
Return 8.`,pythonWalkthrough:`Taking the middle gives 5.
Taking both outside houses gives 4 + 4 = 8.
Return 8.`,explanation:"The best choice when skipping the middle can take both ends since they are separated by a house.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = 4
middle = 5
right = 4
Output = 8`}],n=[{args:[4,5,4],want:8},{args:[1,8,2],want:8}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
