const e=`A sorted stream is partitioned into a lower half and an upper half. The lower half is the same size as the upper or has one extra entry. Given their adjacent boundary values and whether the lower half has the extra entry, return the median. The lower half is nonempty; upperMin may be null only for one item.

**Examples**

\`\`\`text
lowerMax = 3
upperMin = 7
lowerHasExtra = false
Output = 5
\`\`\`

\`\`\`text
lowerMax = 3
upperMin = 8
lowerHasExtra = true
Output = 3
\`\`\`

\`\`\`text
lowerMax = 4
upperMin = null
lowerHasExtra = true
Output = 4
\`\`\``,a=[{title:"Read a median at two boundaries",intuition:"Partitioning by rank puts the middle value or middle pair exactly at the boundary.",approach:"Use the largest lower value alone on odd size and average both boundaries on even size.",hints:["Count the total number of elements using the two half sizes."],code:`function solve(lowerMax, upperMin, lowerHasExtra) {
    if (lowerHasExtra) {
        return lowerMax;
    }
    return (lowerMax + upperMin) / 2;
}`,pythonCode:`def solve(lowerMax, upperMin, lowerHasExtra):
    if lowerHasExtra:
        return lowerMax
    return (lowerMax+upperMin)/2`,englishPseudocode:{javascript:`FUNCTION read the median between halves
    If the lower half has one extra value, its largest value occupies the middle
    Otherwise the two boundary values share the middle
    Return the lone middle value or the average of the middle pair`,python:`FUNCTION read the median between halves
    If the lower half has one extra value, its largest value occupies the middle
    Otherwise the two boundary values share the middle
    Return the lone middle value or the average of the middle pair`},walkthrough:`1. For halves [1,3] and [7,8], the boundary values are 3 and 7.
2. Their sizes are equal, so both numbers sit in the middle.
3. Return their average, 5.`,pythonWalkthrough:`1. For halves [1,3] and [7,8], the boundary values are 3 and 7.
2. Their sizes are equal, so both numbers sit in the middle.
3. Return their average, 5.`,explanation:"A max-heap for the lower half and min-heap for the upper half expose both boundary values in constant time.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`lowerMax = 3
upperMin = 7
lowerHasExtra = false
Output = 5`}],n=[{args:[3,7,!1],want:5},{args:[3,8,!0],want:3},{args:[4,null,!0],want:4}],t={descriptionMarkdown:e,solutions:a,cases:n};export{n as cases,t as default,e as descriptionMarkdown,a as solutions};
