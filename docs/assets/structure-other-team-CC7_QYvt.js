const e="Adjacent vertices must have different colors, numbered 0 and 1. Given the color of one vertex, return the color its uncolored neighbor needs.\n\n**Examples**\n\n```text\ncolor = 0\nOutput = 1\n```\n\n```text\ncolor = 1\nOutput = 0\n```",o=[{title:"Color one neighbor",intuition:"Once one endpoint has a color, only the other color is legal for its neighbor.",hints:["Which color would create an edge with equal colors?"],approach:"Return the other of the two color labels.",explanation:"This is the local decision used when coloring a bipartite component.",code:`function solve(color) {
    if (color === 0) return 1;
    return 0;
}`,pythonCode:`def solve(color):
    if color == 0:
        return 1
    return 0`,englishPseudocode:{javascript:`FUNCTION color one neighbor
    If this vertex uses the first color:
        Give its neighbor the second.
    Otherwise give its neighbor the first color.`,python:`FUNCTION color one neighbor
    If this vertex uses the first color:
        Give its neighbor the second.
    Otherwise give its neighbor the first color.`},walkthrough:`The current vertex uses 0.
Its neighbor must differ, so return 1.`,pythonWalkthrough:`The current vertex uses 0.
Its neighbor must differ, so return 1.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`color = 0
Output = 1`}],t=[{args:[0],want:1},{args:[1],want:0}],n={descriptionMarkdown:e,solutions:o,cases:t};export{t as cases,n as default,e as descriptionMarkdown,o as solutions};
