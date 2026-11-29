const t=`Known left and right maxima enclose the remaining bars. Given the next ground on each side, settle one position. Choose the left only when its maximum is strictly smaller; a tie uses the right. Return [side, updated maximum on that side, added water].

**Examples**

\`\`\`text
leftMax = 3
rightMax = 3
leftGround = 1
rightGround = 5
Output = ["right", 5, 0]
\`\`\`

\`\`\`text
leftMax = 2
rightMax = 6
leftGround = 1
rightGround = 4
Output = ["left", 2, 1]
\`\`\``,e=[{title:"Update the boundary that pays for water",intuition:"A new high bar raises the boundary for later positions but has no water over itself. Equal boundary maxima make either end safe to process.",approach:"Advance the lower boundary and update its maximum before charging depth.",hints:["Store the newly reached bar before calculating the water at that position."],code:`function solve(leftMax, rightMax, leftGround, rightGround) {
    if (leftMax < rightMax) {
        let boundary = Math.max(leftMax, leftGround);
        return ["left", boundary, boundary - leftGround];
    }
    let boundary = Math.max(rightMax, rightGround);
    return ["right", boundary, boundary - rightGround];
}`,pythonCode:`def solve(leftMax, rightMax, leftGround, rightGround):
    if leftMax < rightMax:
        boundary = max(leftMax,leftGround)
        return ["left",boundary,boundary-leftGround]
    boundary = max(rightMax,rightGround)
    return ["right",boundary,boundary-rightGround]`,englishPseudocode:{javascript:`FUNCTION carry one basin boundary forward
    Select the side with the lower known boundary, taking the right on a tie
    Include that side’s newly reached bar in its maximum
    Charge only the water between that updated level and its ground
    Return the side, new maximum and depth`,python:`FUNCTION carry one basin boundary forward
    Select the side with the lower known boundary, taking the right on a tie
    Include that side’s newly reached bar in its maximum
    Charge only the water between that updated level and its ground
    Return the side, new maximum and depth`},walkthrough:`1. The boundaries are both 3; the next ground is 1 on the left and 5 on the right.
2. The tie chooses right. Ground 5 raises the right maximum to 5.
3. Its own water depth is zero. Return [right,5,0].`,pythonWalkthrough:`1. The boundaries are both 3; the next ground is 1 on the left and 5 on the right.
2. The tie chooses right. Ground 5 raises the right maximum to 5.
3. Its own water depth is zero. Return [right,5,0].`,explanation:"Choosing right on equality makes this drill’s trace agree with both implementations of Trapping Rain Water.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`leftMax = 3
rightMax = 3
leftGround = 1
rightGround = 5
Output = ["right", 5, 0]`}],n=[{args:[3,3,1,5],want:["right",5,0]},{args:[2,6,1,4],want:["left",2,1]}],r={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,r as default,t as descriptionMarkdown,e as solutions};
