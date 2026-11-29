const e="Given the four neighbors of a land cell in up, right, down, left order, with 1 for land and 0 for water or outside, count its exposed sides.\n\n**Examples**\n\n```text\nneighbors = [0, 1, 0, 0]\nOutput = 3\n```\n\n```text\nneighbors = [1, 1, 1, 1]\nOutput = 0\n```",n=[{title:"Count exposed sides of one cell",intuition:"Each direction facing water or the edge contributes one distinct boundary side.",approach:"Inspect all four directions and count the empty ones.",hints:["Which sides are shared by two land cells?"],code:`function solve(neighbors) {
    return neighbors.filter(cell => cell === 0).length;
}`,pythonCode:`def solve(neighbors):
    return neighbors.count(0)`,englishPseudocode:{javascript:`FUNCTION count exposed sides of one cell
    Begin with zero exposed sides
    For each of the four neighbors:
        Count one side when it faces water or outside
    Return the count`,python:`FUNCTION count exposed sides of one cell
    Begin with zero exposed sides
    For each of the four neighbors:
        Count one side when it faces water or outside
    Return the count`},walkthrough:`Neighbors [0,1,0,0].
The top, bottom and left sides are exposed, so the running count ends at 3.`,pythonWalkthrough:`Neighbors [0,1,0,0].
The top, bottom and left sides are exposed, so the running count ends at 3.`,explanation:"Summing this local result over all land cells gives an island perimeter.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`neighbors = [0, 1, 0, 0]
Output = 3`}],o=[{args:[[0,1,0,0]],want:3},{args:[[1,1,1,1]],want:0}],t={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,t as default,e as descriptionMarkdown,n as solutions};
