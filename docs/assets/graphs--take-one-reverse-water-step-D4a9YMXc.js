const e=`From the current height, return which neighboring heights could send water into this cell. Water flows from high to low or across equal heights. Preserve the supplied order.

**Examples**

\`\`\`text
height = 3
neighbors = [2, 3, 5, 1]
Output = [3, 5]
\`\`\`

\`\`\`text
height = 9
neighbors = [1, 4]
Output = []
\`\`\``,t=[{title:"Take one reverse water step",intuition:"Working backward from the ocean follows edges in the opposite direction of downhill flow.",approach:"Keep a neighbor only when water there could flow into the current cell.",hints:["Whose water is moving toward whom in a reverse step?"],code:`function solve(height, neighbors) {
    return neighbors.filter(other => other >= height);
}`,pythonCode:`def solve(height, neighbors):
    return [other for other in neighbors if other >= height]`,englishPseudocode:{javascript:`FUNCTION take one reverse water step
    For each neighboring height:
        Keep it when it is at least as high as the current height
    Return all possible upstream neighbors`,python:`FUNCTION take one reverse water step
    For each neighboring height:
        Keep it when it is at least as high as the current height
    Return all possible upstream neighbors`},walkthrough:`Current height 3; neighboring heights [2,3,5,1].
Height 2 cannot flow uphill.
Heights 3 and 5 can flow in.
Height 1 cannot.
Return [3,5].`,pythonWalkthrough:`Current height 3; neighboring heights [2,3,5,1].
Height 2 cannot flow uphill.
Heights 3 and 5 can flow in.
Height 1 cannot.
Return [3,5].`,explanation:"Run this reverse search from each ocean boundary. A cell present in both visited sets can drain to both oceans.",timeComplexity:"O(D)",spaceComplexity:"O(D)",variables:{D:"number of neighboring heights"},example:`height = 3
neighbors = [2, 3, 5, 1]
Output = [3, 5]`}],n=[{args:[3,[2,3,5,1]],want:[3,5]},{args:[9,[1,4]],want:[]}],h={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,h as default,e as descriptionMarkdown,t as solutions};
