const t="A Fenwick tree numbers slots starting at 1. The block ending at slot i covers as many entries as the largest power of two dividing i. Given a positive i below one billion, return the index just before that block. Find the block width by repeatedly doubling a trial width.\n\n**Examples**\n\n```text\ni = 12\nOutput = 8\n```\n\n```text\ni = 7\nOutput = 6\n```",e=[{title:"Drop the last power-of-two block",intuition:"At index 12 the block width is 4, so its block covers indices 9 through 12.",hints:["When the next doubled width no longer divides i, which width is still valid?"],approach:"Find the largest power of two that divides the endpoint and move left by that width.",explanation:"The next prefix query can resume immediately before this block.",code:`function solve(i) {
    let width = 1;
    while (i % (width * 2) === 0) {
        width *= 2;
    }
    return i - width;
}`,pythonCode:`def solve(i):
    width = 1
    while i % (width * 2) == 0:
        width *= 2
    return i - width`,englishPseudocode:{javascript:`FUNCTION drop the last power-of-two block
    Start with a block one entry wide.
    While the endpoint is divisible by twice this width:
        Double the width.
    Return the endpoint immediately before the completed block.`,python:`FUNCTION drop the last power-of-two block
    Start with a block one entry wide.
    While the endpoint is divisible by twice this width:
        Double the width.
    Return the endpoint immediately before the completed block.`},walkthrough:`At 12, width 2 divides 12, so use 2.
Width 4 divides 12, so use 4.
Width 8 does not divide 12.
The block covers 9 through 12. Return 8.`,pythonWalkthrough:`At 12, width 2 divides 12, so use 2.
Width 4 divides 12, so use 4.
Width 8 does not divide 12.
The block covers 9 through 12. Return 8.`,timeComplexity:"O(log N)",spaceComplexity:"O(1)",variables:{N:"Supplied positive slot index."},example:`i = 12
Output = 8`}],i=[{args:[12],want:8},{args:[7],want:6},{args:[8],want:0}],n={descriptionMarkdown:t,solutions:e,cases:i};export{i as cases,n as default,t as descriptionMarkdown,e as solutions};
