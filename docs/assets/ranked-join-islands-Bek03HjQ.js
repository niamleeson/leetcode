const e=`Four neighbors of one water cell carry island labels. Zero means water. sizes gives each label's island area at the matching index. Return the area created by turning this cell into land.

**Examples**

~~~text
neighbors = [2, 2, 3, 0]
sizes = [0, 0, 4, 2]
Output = 7
~~~

~~~text
neighbors = [0, 0, 0, 0]
sizes = [0]
Output = 1
~~~`,n=[{args:[[2,2,3,0],[0,0,4,2]],want:7},{args:[[0,0,0,0],[0]],want:1},{args:[[1,1,1,1],[0,8]],want:9}],t=[{title:"Join distinct islands across one flipped cell",intuition:"The same island can touch the water from several directions. Each different neighboring island contributes its full area once.",approach:`Start with one square for the flipped cell
For each distinct neighboring label
    Add the size only if it denotes land
Return the combined area`,hints:["What if the north and east neighbors have the same label?"],code:`function solve(neighbors, sizes) {
    let area = 1;
    for (const id of new Set(neighbors)) {
        if (id !== 0) area += sizes[id];
    }
    return area;
}`,pythonCode:`def solve(neighbors, sizes):
    area = 1
    for label in set(neighbors):
        if label != 0:
            area += sizes[label]
    return area`,englishPseudocode:{javascript:`FUNCTION join distinct islands across one flipped cell
    Start with one square for the flipped cell
    For each distinct neighboring label
        Add the size only if it denotes land
    Return the combined area`,python:`FUNCTION join distinct islands across one flipped cell
    Start with one square for the flipped cell
    For each distinct neighboring label
        Add the size only if it denotes land
    Return the combined area`},walkthrough:"The new cell counts as one. Label two contributes four, its second appearance contributes nothing, label three adds two and water adds nothing. Return seven.",pythonWalkthrough:"The new cell counts as one. Label two contributes four, its second appearance contributes nothing, label three adds two and water adds nothing. Return seven.",explanation:"The same island can touch the water from several directions. Each different neighboring island contributes its full area once. The new cell counts as one. Label two contributes four, its second appearance contributes nothing, label three adds two and water adds nothing. Return seven.",example:`neighbors = [2, 2, 3, 0]
sizes = [0, 0, 4, 2]
Output = 7`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],a={descriptionMarkdown:e,cases:n,solutions:t};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
