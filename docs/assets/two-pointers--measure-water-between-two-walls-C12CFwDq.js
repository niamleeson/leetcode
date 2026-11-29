const e=`Given nonnegative wall heights and valid left and right indices with left less than right, return how much water this pair of vertical lines can contain.

**Examples**

\`\`\`text
heights = [2, 9, 1, 5]
left = 0
right = 3
Output = 6
\`\`\`

\`\`\`text
heights = [0, 5]
left = 0
right = 1
Output = 0
\`\`\``,t=[{title:"Measure water between two walls",intuition:"The shorter wall limits the water level. The horizontal distance limits how wide the container is.",approach:"Choose the shorter wall as the water level. Return the area at this level across that gap.",hints:["Does water rise past the shorter side?"],code:`function solve(heights, left, right) {
    const height = Math.min(heights[left], heights[right]);
    const width = right - left;
    return height * width;
}`,pythonCode:`def solve(heights, left, right):
    height = min(heights[left], heights[right])
    width = right - left
    return height * width`,englishPseudocode:{javascript:`FUNCTION measure water between two walls
    Choose the shorter wall as the water level
    Measure the horizontal gap between the walls
    Return the area at this level across that gap`,python:`FUNCTION measure water between two walls
    Choose the shorter wall as the water level
    Measure the horizontal gap between the walls
    Return the area at this level across that gap`},walkthrough:`At indices 0 and 3 of [2, 9, 1, 5], heights are 2 and 5.
Water reaches height 2 across a width of 3.
Return area 6.`,pythonWalkthrough:`At indices 0 and 3 of [2, 9, 1, 5], heights are 2 and 5.
Water reaches height 2 across a width of 3.
Return area 6.`,explanation:"Keeping the shorter wall while moving the taller wall inward cannot improve the area: the height limit stays the same or drops, and width always shrinks.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`heights = [2, 9, 1, 5]
left = 0
right = 3
Output = 6`}],h=[{args:[[2,9,1,5],0,3],want:6},{args:[[0,5],0,1],want:0}],a={descriptionMarkdown:e,solutions:t,cases:h};export{h as cases,a as default,e as descriptionMarkdown,t as solutions};
