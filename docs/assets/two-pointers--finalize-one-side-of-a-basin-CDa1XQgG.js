const e=`Known left and right maximum heights bound an unprocessed interval. If the left maximum is at most the right maximum, process the next left ground height; otherwise process the next right one. Return [side, trapped water at that position].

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
\`\`\``,t=[{title:"Finalize one side of a basin",intuition:"The smaller known wall has a sufficient opposite wall already. If the next ground exceeds this smaller wall, it sets a new boundary and holds zero here.",approach:"If the known left wall is lower or tied. Return the right side and depth.",hints:["The lower known boundary has an opposite wall at least as high."],code:`function solve(leftHigh, rightHigh, nextLeft, nextRight) {
    if (leftHigh <= rightHigh) {
        return ["left", Math.max(0, leftHigh - nextLeft)];
    }
    return ["right", Math.max(0, rightHigh - nextRight)];
}`,pythonCode:`def solve(left_high, right_high, next_left, next_right):
    if left_high <= right_high:
        return ["left", max(0, left_high - next_left)]
    return ["right", max(0, right_high - next_right)]`,englishPseudocode:{javascript:`FUNCTION finalize one side of a basin
    If the known left wall is lower or tied:
        Measure the next left ground against that wall, with zero as the minimum
        Return the left side and depth
    Otherwise measure the next right ground against its known wall
    Return the right side and depth`,python:`FUNCTION finalize one side of a basin
    If the known left wall is lower or tied:
        Measure the next left ground against that wall, with zero as the minimum
        Return the left side and depth
    Otherwise measure the next right ground against its known wall
    Return the right side and depth`},walkthrough:`Known walls are 4 on the left and 6 on the right, so finalize the left.
Its next ground is 1. Level 4 leaves 3 units above it.
Return [left, 3].`,pythonWalkthrough:`Known walls are 4 on the left and 6 on the right, so finalize the left.
Its next ground is 1. Level 4 leaves 3 units above it.
Return [left, 3].`,explanation:"Finalizing this side without scanning the entire opposite side is valid because any taller unseen wall there would leave the depth unchanged.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left_high = 4
right_high = 6
next_left = 1
next_right = 2
Output = ["left", 3]`}],n=[{args:[4,6,1,2],want:["left",3]},{args:[7,3,2,5],want:["right",0]}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
