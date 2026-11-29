const e="Each completed quadrant is [isLeaf,value]. A leaf value is zero or one; an internal node may carry any placeholder value. Return the merged leaf value when the whole parent is uniform, otherwise −1. Exactly four quadrants are given.\n\n**Examples**\n\n```text\nchildren = [[true, 1], [true, 1], [false, 1], [true, 1]]\nOutput = -1\n```\n\n```text\nchildren = [[true, 0], [true, 0], [true, 0], [true, 0]]\nOutput = 0\n```",t=[{title:"Collapse four completed quadrants",intuition:"A child’s value summarizes every cell only when that child is itself a leaf. Four equal placeholders cannot certify uniform contents.",approach:"Require four leaves and equal values before replacing their parent with one leaf.",hints:["Which property makes a quadrant’s value meaningful for every cell inside it?"],code:`function solve(children) {
    const value = children[0][1];
    for (const [leaf, other] of children) {
        if (!leaf || other !== value) return -1;
    }
    return value;
}`,pythonCode:`def solve(children):
    value = children[0][1]
    for leaf, other in children:
        if not leaf or other != value:
            return -1
    return value`,englishPseudocode:{javascript:`FUNCTION collapse four completed quadrants
    Remember the first quadrant’s value
    Inspect each quadrant:
        Reject the merge if it is internal or its value differs
    Return the shared value if every quadrant passed`,python:`FUNCTION collapse four completed quadrants
    Remember the first quadrant’s value
    Inspect each quadrant:
        Reject the merge if it is internal or its value differs
    Return the shared value if every quadrant passed`},walkthrough:`1. Quadrants are [[true,1],[true,1],[false,1],[true,1]]. The first two certify uniform ones.
2. The third is internal, so its 1 is only a placeholder. Stop checking.
3. Return −1 and keep the parent internal.`,pythonWalkthrough:`1. Quadrants are [[true,1],[true,1],[false,1],[true,1]]. The first two certify uniform ones.
2. The third is internal, so its 1 is only a placeholder. Stop checking.
3. Return −1 and keep the parent internal.`,explanation:"The recursive constructor can apply this test after building the four subregions without scanning all their cells again.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`children = [[true, 1], [true, 1], [false, 1], [true, 1]]
Output = -1`}],r=[{args:[[[!0,1],[!0,1],[!1,1],[!0,1]]],want:-1},{args:[[[!0,0],[!0,0],[!0,0],[!0,0]]],want:0},{args:[[[!0,0],[!0,0],[!0,1],[!0,0]]],want:-1}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
