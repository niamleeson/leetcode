const e="A directed graph is given as a list of [from, to] edges. Return the same list in the same order, reversing the direction of every edge.\n\n**Examples**\n\n```text\nedges = [[0, 1], [2, 1]]\nOutput = [[1, 0], [1, 2]]\n```\n\n```text\nedges = []\nOutput = []\n```",r=[{title:"Reverse a list of arrows",intuition:"Following a reversed edge tells you who could reach your current vertex in the original graph.",hints:["Which end becomes the starting point after reversal?"],approach:"Exchange the two endpoints of each arrow.",explanation:"Reversing every edge also reverses every directed path.",code:`function solve(edges) {
    return edges.map(([from, to]) => [to, from]);
}`,pythonCode:`def solve(edges):
    return [[end, start] for start, end in edges]`,englishPseudocode:{javascript:`FUNCTION reverse a list of arrows
    For every original arrow:
        Record an arrow from its old destination to its old source.
    Return the reversed arrows in their original list order.`,python:`FUNCTION reverse a list of arrows
    For every original arrow:
        Record an arrow from its old destination to its old source.
    Return the reversed arrows in their original list order.`},walkthrough:`Reverse 0 → 1 into 1 → 0.
Reverse 2 → 1 into 1 → 2.
Return [[1, 0], [1, 2]].`,pythonWalkthrough:`Reverse 0 → 1 into 1 → 0.
Reverse 2 → 1 into 1 → 2.
Return [[1, 0], [1, 2]].`,timeComplexity:"O(E)",spaceComplexity:"O(E)",variables:{E:"Number of arrows."},example:`edges = [[0, 1], [2, 1]]
Output = [[1, 0], [1, 2]]`}],t=[{args:[[[0,1],[2,1]]],want:[[1,0],[1,2]]},{args:[[]],want:[]},{args:[[[0,0]]],want:[[0,0]]}],o={descriptionMarkdown:e,solutions:r,cases:t};export{t as cases,o as default,e as descriptionMarkdown,r as solutions};
