const n=`You scan children from left to right. Given the previous rating and candy count and the new rating, return the minimum candy count needed for the new child to satisfy the left-neighbor rule alone.

**Examples**

\`\`\`text
oldRating = 3
oldCandy = 2
rating = 5
Output = 3
\`\`\`

\`\`\`text
oldRating = 5
oldCandy = 3
rating = 5
Output = 1
\`\`\``,e=[{title:"Give candy on an uphill step",intuition:"Only a higher rating than the previous child imposes a larger minimum from the left.",approach:"If the new rating is higher, give one more candy than the previous child. Otherwise start the new child at one candy.",hints:["Equal ratings do not impose an ordering."],code:`function solve(oldRating, oldCandy, rating) {
    if (rating > oldRating) return oldCandy + 1;
    return 1;
}`,pythonCode:`def solve(oldRating, oldCandy, rating):
    if rating > oldRating:
        return oldCandy + 1
    return 1`,englishPseudocode:{javascript:`FUNCTION Give candy on an uphill step
    If the new rating is higher, give one more candy than the previous child.
    Otherwise start the new child at one candy.`,python:`FUNCTION Give candy on an uphill step
    If the new rating is higher, give one more candy than the previous child.
    Otherwise start the new child at one candy.`},walkthrough:`A child with rating 3 and two candies is followed by rating 5.
The higher rating needs at least three candies.`,pythonWalkthrough:`A child with rating 3 and two candies is followed by rating 5.
The higher rating needs at least three candies.`,explanation:"A second scan in the opposite direction provides the requirement from the other neighbor.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`oldRating = 3
oldCandy = 2
rating = 5
Output = 3`}],t=[{args:[3,2,5],want:3},{args:[5,3,5],want:1}],i={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,i as default,n as descriptionMarkdown,e as solutions};
