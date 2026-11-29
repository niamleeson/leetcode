const e=`A popped vertex has the supplied list of neighbor IDs. A Boolean list records which vertex IDs are already seen, including the popped vertex. Mark a neighbor at its first discovery. Return the newly scheduled IDs in the order they should be pushed.

**Examples**

\`\`\`text
neighbors = [0, 2, 2, 1]
seen = [true, false, false]
Output = [2, 1]
\`\`\`

\`\`\`text
neighbors = [1, 1]
seen = [false, true]
Output = []
\`\`\``,n=[{title:"Discover neighbors from one popped vertex",intuition:"Marking a neighbor before examining the next edge prevents two edges from scheduling that neighbor twice.",approach:"Scan the neighbor list once. Mark unseen IDs as soon as you add them to the pending list.",hints:["When should the second encounter of the same neighbor see a mark?"],code:`function solve(neighbors, seen) {
    const pending = [];
    for (const v of neighbors) {
        if (seen[v]) {
            continue;
        }
        seen[v] = true;
        pending.push(v);
    }
    return pending;
}`,pythonCode:`def solve(neighbors, seen):
    pending = []
    for v in neighbors:
        if seen[v]:
            continue
        seen[v] = True
        pending.append(v)
    return pending`,englishPseudocode:{javascript:`FUNCTION discover neighbors from one popped vertex
    Begin with no new work
    For each neighboring vertex:
        Skip it if it has been discovered already
        Otherwise mark it seen and save it for the stack
    Return the new entries in push order`,python:`FUNCTION discover neighbors from one popped vertex
    Begin with no new work
    For each neighboring vertex:
        Skip it if it has been discovered already
        Otherwise mark it seen and save it for the stack
    Return the new entries in push order`},walkthrough:`Only vertex 0 is marked. The neighbor list is [0, 2, 2, 1].
Skip 0. Mark 2 and schedule it. Its repeated edge now sees the mark and is skipped.
Mark and schedule 1. Return [2, 1].`,pythonWalkthrough:`Only vertex 0 is marked. The neighbor list is [0, 2, 2, 1].
Skip 0. Mark 2 and schedule it. Its repeated edge now sees the mark and is skipped.
Mark and schedule 1. Return [2, 1].`,explanation:"Repeating this action for each popped vertex explores every reachable vertex once.",timeComplexity:"O(D + 1)",spaceComplexity:"O(D + 1)",variables:{D:"Number of supplied neighbor entries. Space includes the output."},example:`neighbors = [0, 2, 2, 1]
seen = [true, false, false]
Output = [2, 1]`}],t=[{args:[[0,2,2,1],[!0,!1,!1]],want:[2,1]},{args:[[1,1],[!1,!0]],want:[]}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
