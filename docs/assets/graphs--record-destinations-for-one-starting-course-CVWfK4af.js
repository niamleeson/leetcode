const e=`There are n courses. You know the IDs reached from a single starting course using at least one prerequisite edge. Build and return one Boolean row with true at those destination IDs.

**Examples**

\`\`\`text
n = 4
reached = [1, 3]
Output = [false, true, false, true]
\`\`\`

\`\`\`text
n = 2
reached = []
Output = [false, false]
\`\`\``,t=[{title:"Record destinations for one starting course",intuition:"The row is identified by the source. The positions within it identify possible destinations. A zero-length path is excluded here.",approach:"Allocate one Boolean per destination. Mark the entries for IDs reached by the supplied nonempty paths.",hints:["When the source is fixed, which coordinate still changes?"],code:`function solve(n, reached) {
    const row = Array(n).fill(false);
    for (const course of reached) {
        row[course] = true;
    }
    return row;
}`,pythonCode:`def solve(n, reached):
    row = [False] * n
    for course in reached:
        row[course] = True
    return row`,englishPseudocode:{javascript:`FUNCTION record destinations for one starting course
    Make one false entry for each possible destination
    For every course reached from this one source:
        Mark that destination in the row
    Return the completed row`,python:`FUNCTION record destinations for one starting course
    Make one false entry for each possible destination
    For every course reached from this one source:
        Mark that destination in the row
    Return the completed row`},walkthrough:`In a graph with links 0→1→3, the supplied destinations reached from 0 are [1,3].
Start with four false entries; mark positions 1 and 3.
Return [false,true,false,true]. A question about 0→3 reads true at position 3.`,pythonWalkthrough:`In a graph with links 0→1→3, the supplied destinations reached from 0 are [1,3].
Start with four false entries; mark positions 1 and 3.
Return [false,true,false,true]. A question about 0→3 reads true at position 3.`,explanation:"A separate search from each course supplies one row per source. A prerequisite query then reads the entry at its source row and destination column.",timeComplexity:"O(V + R)",spaceComplexity:"O(V)",variables:{V:"Number of courses.",R:"Number of reached destination IDs supplied."},example:`n = 4
reached = [1, 3]
Output = [false, true, false, true]`}],n=[{args:[4,[1,3]],want:[!1,!0,!1,!0]},{args:[2,[]],want:[!1,!1]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
