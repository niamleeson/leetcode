const t=`Return the fewest rotations needed to show target on top of one domino. Return -1 when that is impossible.

**Examples**

\`\`\`text
top = 5
bottom = 2
target = 2
Output = 1
\`\`\`

\`\`\`text
top = 2
bottom = 2
target = 2
Output = 0
\`\`\``,e=[{title:"Price one domino for a chosen top value",intuition:"There are exactly two possible upward faces. Check the current face before paying to flip.",approach:"Check the top for a free match, then check the bottom for a match needing one flip. Report failure if neither matches.",hints:["If both faces match, do you need a rotation?"],code:`function solve(top, bottom, target) {
    if (top === target) return 0;
    if (bottom === target) return 1;
    return -1;
}`,pythonCode:`def solve(top, bottom, target):
    if top == target:
        return 0
    if bottom == target:
        return 1
    return -1`,englishPseudocode:{javascript:`FUNCTION price one domino for a chosen top value
    If the top already matches, return zero rotations
    If only the bottom matches, return one rotation
    Otherwise report that neither face can supply the target`,python:`FUNCTION price one domino for a chosen top value
    If the top already matches, return zero rotations
    If only the bottom matches, return one rotation
    Otherwise report that neither face can supply the target`},explanation:"A rotation can exchange the two existing faces. It cannot produce a value absent on both sides.",walkthrough:"For top=5, bottom=2, target=2, the top misses and the bottom matches. One flip is sufficient.",pythonWalkthrough:"For top=5, bottom=2, target=2, the top misses and the bottom matches. One flip is sufficient.",example:`top = 5
bottom = 2
target = 2
Output = 1`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],o=[{args:[5,2,2],want:1},{args:[2,2,2],want:0},{args:[1,3,2],want:-1}],n={descriptionMarkdown:t,solutions:e,cases:o};export{o as cases,n as default,t as descriptionMarkdown,e as solutions};
