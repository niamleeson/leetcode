const e=`Join the ends of [4, 1, 4]. Decide which straight-row selection is now illegal and find the new best total of 4.

**Examples**

\`\`\`text
left = 4
middle = 1
right = 4
Output = 4
\`\`\`

\`\`\`text
left = 1
middle = 7
right = 3
Output = 7
\`\`\``,t=[{title:"Close a row into a circle",intuition:"In a circle of exactly three houses, every pair is adjacent. The two outer houses of the old row are now neighbors too.",approach:"Compare the three single-house totals on this three-house circle.",hints:["Which pair becomes adjacent when you join the row’s ends?"],code:`function solve(left, middle, right) {
    return Math.max(left, middle, right);
}`,pythonCode:`def solve(left, middle, right):
    return max(left, middle, right)`,englishPseudocode:{javascript:`FUNCTION close a row into a circle
    Treat the last and first houses as neighbors
    Choose the highest-valued single house and return its amount`,python:`FUNCTION close a row into a circle
    Treat the last and first houses as neighbors
    Choose the highest-valued single house and return its amount`},walkthrough:`For [4, 1, 4], the old outside pair would pay 8.
Closing the circle makes that pair illegal. Each house is adjacent to both others.
Compare the three single-house totals and return 4.`,pythonWalkthrough:`For [4, 1, 4], the old outside pair would pay 8.
Closing the circle makes that pair illegal. Each house is adjacent to both others.
Compare the three single-house totals and return 4.`,explanation:"With only three nodes on the circle, picking any house excludes the other two.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = 4
middle = 1
right = 4
Output = 4`}],o=[{args:[4,1,4],want:4},{args:[1,7,3],want:7}],n={descriptionMarkdown:e,solutions:t,cases:o};export{o as cases,n as default,e as descriptionMarkdown,t as solutions};
