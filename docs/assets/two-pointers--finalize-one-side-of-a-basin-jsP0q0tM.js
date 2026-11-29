const t=`Known left and right maximum heights bound an unprocessed interval. If the left maximum is strictly smaller than the right maximum, process the next left ground height; otherwise process the next right one. Return [side, trapped water at that position].

**Examples**

\`\`\`text
left_high = 4
right_high = 6
next_left = 1
next_right = 2
Output = ["left", 3]
\`\`\`

\`\`\`text
left_high = 7
right_high = 3
next_left = 2
next_right = 5
Output = ["right", 0]
\`\`\`

\`\`\`text
left_high = 3
right_high = 3
next_left = 0
next_right = 2
Output = ["right", 1]
\`\`\``,e=[{title:"Finalize one side of a basin",intuition:"The smaller known wall has a sufficient opposite wall already. If the next ground exceeds this smaller wall, it sets a new boundary and holds zero here.",approach:"Compare the two known wall heights. Settle the left on a strictly smaller left height and the right otherwise, charging any depth above the selected ground.",hints:["The lower known boundary has an opposite wall at least as high."],code:`function solve(leftHigh, rightHigh, nextLeft, nextRight) {
    if (leftHigh < rightHigh) {
        return ["left", Math.max(0, leftHigh - nextLeft)];
    }
    return ["right", Math.max(0, rightHigh - nextRight)];
}`,pythonCode:`def solve(left_high, right_high, next_left, next_right):
    if left_high < right_high:
        return ["left", max(0, left_high - next_left)]
    return ["right", max(0, right_high - next_right)]`,englishPseudocode:{javascript:`FUNCTION finalize one side of a basin
    If the known left wall is strictly lower:
        Measure the next left ground against that wall, with zero as the minimum
        Return the left side and depth
    Otherwise measure the next right ground against its known wall
    Return the right side and depth`,python:`FUNCTION finalize one side of a basin
    If the known left wall is strictly lower:
        Measure the next left ground against that wall, with zero as the minimum
        Return the left side and depth
    Otherwise measure the next right ground against its known wall
    Return the right side and depth`},walkthrough:`Known walls are 4 on the left and 6 on the right, so finalize the left.
Its next ground is 1. Level 4 leaves 3 units above it.
Return [left, 3].`,pythonWalkthrough:`Known walls are 4 on the left and 6 on the right, so finalize the left.
Its next ground is 1. Level 4 leaves 3 units above it.
Return [left, 3].`,explanation:"Finalizing this side without scanning the entire opposite side is valid because any taller unseen wall there would leave the depth unchanged. When both known walls are equally high, either side can be finalized. This lesson settles the right side on a tie, as both full solutions do.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left_high = 4
right_high = 6
next_left = 1
next_right = 2
Output = ["left", 3]`}],n=[{args:[4,6,1,2],want:["left",3]},{args:[7,3,2,5],want:["right",0]},{args:[3,3,0,2],want:["right",1]}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
