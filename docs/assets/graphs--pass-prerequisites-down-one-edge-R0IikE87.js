const e=`Course p is a direct prerequisite of the current course. Given sorted IDs already known for the current course and sorted earlier prerequisites of p, return the sorted union including p. IDs are nonnegative integers.

This set-propagation method explains transitive prerequisites. The Course Schedule IV solutions on the next page use reachability rows and intermediate stops; the next two exercises practice those representations.

**Examples**

\`\`\`text
known = [1, 4]
p = 3
earlier = [0, 1]
Output = [0, 1, 3, 4]
\`\`\`

\`\`\`text
known = []
p = 2
earlier = []
Output = [2]
\`\`\``,n=[{title:"Pass prerequisites down one edge",intuition:"Every prerequisite of a direct prerequisite must also come before this course.",approach:"Merge the inherited and direct IDs with the course’s earlier discoveries.",hints:["Why does a prerequisite two links away still count?"],code:`function solve(known, p, earlier) {
    const all = new Set([...known, p, ...earlier]);
    return [...all].sort((a, b) => a - b);
}`,pythonCode:`def solve(known, p, earlier):
    return sorted(set(known) | {p} | set(earlier))`,englishPseudocode:{javascript:`FUNCTION pass prerequisites down one edge
    Collect all already known prerequisites
    Add the direct prerequisite and each of its own prerequisites
    Remove duplicates and return the IDs in ascending order`,python:`FUNCTION pass prerequisites down one edge
    Collect all already known prerequisites
    Add the direct prerequisite and each of its own prerequisites
    Remove duplicates and return the IDs in ascending order`},walkthrough:`Known [1,4], direct prerequisite 3, its earlier prerequisites [0,1].
Merge 3,0,1 with the known set.
Return [0,1,3,4].`,pythonWalkthrough:`Known [1,4], direct prerequisite 3, its earlier prerequisites [0,1].
Merge 3,0,1 with the known set.
Return [0,1,3,4].`,explanation:"Processing courses in topological order ensures a prerequisite’s own set is ready before it is passed on.",timeComplexity:"O(N log N)",spaceComplexity:"O(N)",variables:{N:"total number of supplied IDs including the direct prerequisite"},example:`known = [1, 4]
p = 3
earlier = [0, 1]
Output = [0, 1, 3, 4]`}],r=[{args:[[1,4],3,[0,1]],want:[0,1,3,4]},{args:[[],2,[]],want:[2]}],t={descriptionMarkdown:e,solutions:n,cases:r};export{r as cases,t as default,e as descriptionMarkdown,n as solutions};
