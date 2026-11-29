const e=`A positive asteroid moving right meets a negative asteroid moving left. Return the survivors of just this pair in order. Equal sizes destroy both.

**Examples**

\`\`\`text
right_mover = 4
left_mover = -7
Output = [-7]
\`\`\`

\`\`\`text
right_mover = 5
left_mover = -5
Output = []
\`\`\`

\`\`\`text
right_mover = 6
left_mover = -2
Output = [6]
\`\`\``,t=[{title:"Resolve one head-on collision",intuition:"The signs tell the directions, while magnitudes determine which body survives a head-on collision.",approach:"Compare the sizes of the two approaching asteroids. If tied, return no survivors.",hints:["Compare absolute sizes only after confirming the pair approaches."],code:`function solve(rightMover, leftMover) {
    if (rightMover > -leftMover) {
        return [rightMover];
    }
    if (rightMover < -leftMover) {
        return [leftMover];
    }
    return [];
}`,pythonCode:`def solve(right_mover, left_mover):
    if right_mover > -left_mover:
        return [right_mover]
    if right_mover < -left_mover:
        return [left_mover]
    return []`,englishPseudocode:{javascript:`FUNCTION resolve one head-on collision
    Compare the sizes of the two approaching asteroids
    If the right mover is larger, keep it alone
    If the left mover is larger, keep it alone
    If tied, return no survivors`,python:`FUNCTION resolve one head-on collision
    Compare the sizes of the two approaching asteroids
    If the right mover is larger, keep it alone
    If the left mover is larger, keep it alone
    If tied, return no survivors`},walkthrough:`A right-moving 4 meets a left-moving −7.
Sizes are 4 and 7, so the left-moving asteroid survives.
Return [−7].`,pythonWalkthrough:`A right-moving 4 meets a left-moving −7.
Sizes are 4 and 7, so the left-moving asteroid survives.
Return [−7].`,explanation:"In a longer line, a surviving left mover may collide again with a previous right mover. A survivor stack exposes that next neighbor.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`right_mover = 4
left_mover = -7
Output = [-7]`}],o=[{args:[4,-7],want:[-7]},{args:[5,-5],want:[]},{args:[6,-2],want:[6]}],r={descriptionMarkdown:e,solutions:t,cases:o};export{o as cases,r as default,e as descriptionMarkdown,t as solutions};
