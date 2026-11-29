const e=`Each entry is the farthest absolute landing from one position in the current jump layer. Return the farthest landing reachable from any of these positions, including the old edge.

**Examples**

\`\`\`text
edge = 2
landings = [3, 5, 4]
Output = 5
\`\`\`

\`\`\`text
edge = 0
landings = [0]
Output = 0
\`\`\``,n=[{title:"Find the edge after one more jump",intuition:"Every launch point in the layer costs the same number of jumps to reach.",approach:"For every launch in the layer, extend the next edge if it reaches farther. Return the greatest edge.",hints:["Take the best reach across the whole layer before counting another jump."],code:`function solve(edge, landings) {
    for (const end of landings) edge = Math.max(edge, end);
    return edge;
}`,pythonCode:`def solve(edge, landings):
    for end in landings:
        edge = max(edge, end)
    return edge`,englishPseudocode:{javascript:`FUNCTION Find the edge after one more jump
    For every launch in the layer, extend the next edge if it reaches farther.
    Return the greatest edge.`,python:`FUNCTION Find the edge after one more jump
    For every launch in the layer, extend the next edge if it reaches farther.
    Return the greatest edge.`},walkthrough:`The current edge is 2.
Landing 3 raises it to 3. Landing 5 raises it to 5. Landing 4 leaves it at 5.`,pythonWalkthrough:`The current edge is 2.
Landing 3 raises it to 3. Landing 5 raises it to 5. Landing 4 leaves it at 5.`,explanation:"The next layer represents one additional jump, regardless of which launch produces its farthest landing.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of supplied landings."},example:`edge = 2
landings = [3, 5, 4]
Output = 5`}],t=[{args:[2,[3,5,4]],want:5},{args:[0,[0]],want:0}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
