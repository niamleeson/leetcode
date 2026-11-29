const e=`A tree with at least three vertices is given as degrees plus [leaf,neighbor] pairs for every current leaf. Apply one simultaneous round. Return [updated degrees, newly exposed leaves in vertex order]. Removed vertices have degree zero. If a single center ends with degree zero, it is not a new leaf.

**Examples**

\`\`\`text
degrees = [1, 2, 2, 2, 1]
cuts = [[0, 1], [4, 3]]
Output = [[0, 1, 2, 1, 0], [1, 3]]
\`\`\`

\`\`\`text
degrees = [1, 2, 1]
cuts = [[0, 1], [2, 1]]
Output = [[0, 0, 0], []]
\`\`\``,n=[{title:"Remove exactly the current tree leaves",intuition:"A round is defined by the leaves present before it starts. Finish every supplied cut before searching for the next layer.",approach:"Remove only the frozen batch and decrement its neighbors. Collect the next degree-one vertices after every cut is finished.",hints:["Newly exposed leaves must survive until the next round."],code:`function solve(degrees, cuts) {
    for (const [leaf, neighbor] of cuts) {
        degrees[leaf] = 0;
        degrees[neighbor] -= 1;
    }
    const following = [];
    for (let v = 0; v < degrees.length; v++) {
        if (degrees[v] === 1) {
            following.push(v);
        }
    }
    return [degrees, following];
}`,pythonCode:`def solve(degrees, cuts):
    for leaf, neighbor in cuts:
        degrees[leaf] = 0
        degrees[neighbor] -= 1
    following = []
    for v in range(len(degrees)):
        if degrees[v] == 1:
            following.append(v)
    return [degrees, following]`,englishPseudocode:{javascript:`FUNCTION remove exactly the current tree leaves
    For each leaf in the original layer:
        Remove that leaf and its edge to the neighbor
    After all original leaves are gone, scan the surviving degrees
        Collect each vertex with exactly one remaining edge
    Return the new degrees and the next layer`,python:`FUNCTION remove exactly the current tree leaves
    For each leaf in the original layer:
        Remove that leaf and its edge to the neighbor
    After all original leaves are gone, scan the surviving degrees
        Collect each vertex with exactly one remaining edge
    Return the new degrees and the next layer`},walkthrough:`A five-node path has degrees [1,2,2,2,1]. Its original leaves are 0 and 4.
Cut 0→1 to get [0,1,2,2,1]. Vertex 1 waits for the next round.
Cut 4→3 to get [0,1,2,1,0]. The degree-one vertices are now 1 and 3.
Return [[0,1,2,1,0],[1,3]].`,pythonWalkthrough:`A five-node path has degrees [1,2,2,2,1]. Its original leaves are 0 and 4.
Cut 0→1 to get [0,1,2,2,1]. Vertex 1 waits for the next round.
Cut 4→3 to get [0,1,2,1,0]. The degree-one vertices are now 1 and 3.
Return [[0,1,2,1,0],[1,3]].`,explanation:"Stopping at one or two remaining vertices yields tree centers. A full search tracks the remaining count as well as the current batch.",timeComplexity:"O(V)",spaceComplexity:"O(V)",variables:{V:"Number of tree vertices; the cut list has at most V entries."},example:`degrees = [1, 2, 2, 2, 1]
cuts = [[0, 1], [4, 3]]
Output = [[0, 1, 2, 1, 0], [1, 3]]`}],t=[{args:[[1,2,2,2,1],[[0,1],[4,3]]],want:[[0,1,2,1,0],[1,3]]},{args:[[1,2,1],[[0,1],[2,1]]],want:[[0,0,0],[]]}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
