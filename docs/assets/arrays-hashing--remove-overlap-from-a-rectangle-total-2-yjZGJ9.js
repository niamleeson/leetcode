const e=`Given a rectangle prefix total through its bottom-right corner, the strip above your target, the strip to its left, and the overlap of those strips, return the target sum. All four totals use the same grid origin.

**Examples**

\`\`\`text
whole = 10
above = 3
left = 4
overlap = 1
Output = 4
\`\`\`

\`\`\`text
whole = 10
above = 3
left = 0
overlap = 0
Output = 7
\`\`\``,t=[{title:"Remove overlap from a rectangle total",intuition:"Removing two strips also removes their shared corner twice. Restore one copy of that corner.",approach:"Begin with the entire prefix rectangle. Return the remainder.",hints:["Track how many times the top-left corner was subtracted."],code:`function solve(whole, above, left, overlap) {
    return whole - above - left + overlap;
}`,pythonCode:`def solve(whole, above, left, overlap):
    return whole - above - left + overlap`,englishPseudocode:{javascript:`FUNCTION remove overlap from a rectangle total
    Begin with the entire prefix rectangle
    Remove the top strip and the left strip
    Restore the corner shared by both strips
    Return the remainder`,python:`FUNCTION remove overlap from a rectangle total
    Begin with the entire prefix rectangle
    Remove the top strip and the left strip
    Restore the corner shared by both strips
    Return the remainder`},walkthrough:`For grid [[1, 2], [3, 4]], the entire rectangle totals 10.
Remove the top row worth 3 and the left column worth 4, leaving 3.
Their top-left overlap is 1. Add it back and return 4.`,pythonWalkthrough:`For grid [[1, 2], [3, 4]], the entire rectangle totals 10.
Remove the top row worth 3 and the left column worth 4, leaving 3.
Their top-left overlap is 1. Add it back and return 4.`,explanation:"Each unwanted cell outside the overlap is removed once. The add-back gives the overlap the same net removal.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`whole = 10
above = 3
left = 4
overlap = 1
Output = 4`}],o=[{args:[10,3,4,1],want:4},{args:[10,3,0,0],want:7}],r={descriptionMarkdown:e,solutions:t,cases:o};export{o as cases,r as default,e as descriptionMarkdown,t as solutions};
