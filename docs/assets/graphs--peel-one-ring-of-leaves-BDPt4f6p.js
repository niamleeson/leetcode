const e="Given the degrees of vertices in a tree with at least three vertices, return the vertex IDs removed by one simultaneous trimming round.\n\n**Examples**\n\n```text\ndegrees = [1, 2, 2, 1]\nOutput = [0, 3]\n```\n\n```text\ndegrees = [3, 1, 1, 1]\nOutput = [1, 2, 3]\n```",n=[{title:"Peel one ring of leaves",intuition:"A leaf has just one neighbor and lies on the outside of the tree.",approach:"Identify the whole current leaf layer before any degree changes.",hints:["Why collect the entire round before removing newly exposed leaves?"],code:`function solve(degrees) {
    const leaves = [];
    for (let i = 0; i < degrees.length; i++) {
        if (degrees[i] === 1) leaves.push(i);
    }
    return leaves;
}`,pythonCode:`def solve(degrees):
    return [i for i, degree in enumerate(degrees) if degree == 1]`,englishPseudocode:{javascript:`FUNCTION peel one ring of leaves
    For each vertex in number order:
        Save its ID when it has exactly one incident edge
    Return the current outer layer`,python:`FUNCTION peel one ring of leaves
    For each vertex in number order:
        Save its ID when it has exactly one incident edge
    Return the current outer layer`},walkthrough:`A four-vertex path has degrees [1,2,2,1].
Only vertices 0 and 3 are leaves, so return [0,3].`,pythonWalkthrough:`A four-vertex path has degrees [1,2,2,1].
Only vertices 0 and 3 are leaves, so return [0,3].`,explanation:"Repeatedly removing a whole leaf layer until one or two vertices remain identifies the centers of a tree.",timeComplexity:"O(V)",spaceComplexity:"O(V)",variables:{V:"number of vertices"},example:`degrees = [1, 2, 2, 1]
Output = [0, 3]`}],t=[{args:[[1,2,2,1]],want:[0,3]},{args:[[3,1,1,1]],want:[1,2,3]}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
