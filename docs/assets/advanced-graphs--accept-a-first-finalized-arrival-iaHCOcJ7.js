const e=`A min-priority queue has just returned [time, vertex]. For this vertex, finalized is null if no entry has been finalized or its previously finalized arrival time otherwise. With nonnegative travel times it cannot be improved after finalization. Return [true, time] if this entry should expand its outgoing edges; otherwise return [false, previously finalized time].

**Examples**

\`\`\`text
time = 4
finalized = 4
Output = [false, 4]
\`\`\`

\`\`\`text
time = 4
finalized = null
Output = [true, 4]
\`\`\`

\`\`\`text
time = 8
finalized = 4
Output = [false, 4]
\`\`\``,t=[{title:"Accept a first finalized arrival",intuition:"A finalized table contains completed work. Even an equally fast duplicate has no new outgoing edges to explore.",approach:"Inspect the finalized entry for this vertex. The first pop records its time and expands the vertex, while all subsequent pops reuse that recorded time.",hints:["Does the table record a proposed cost, or a vertex already expanded?"],code:`function solve(time, finalized) {
    if (finalized !== null) {
        return [false, finalized];
    }
    return [true, time];
}`,pythonCode:`def solve(time, finalized):
    if finalized is not None:
        return [False, finalized]
    return [True, time]`,englishPseudocode:{javascript:`FUNCTION accept a first finalized arrival
    If an earlier pop already finalized this vertex:
        Keep its arrival time and report that no expansion is needed
    Otherwise finalize the newly popped time and report that it needs expansion`,python:`FUNCTION accept a first finalized arrival
    If an earlier pop already finalized this vertex:
        Keep its arrival time and report that no expansion is needed
    Otherwise finalize the newly popped time and report that it needs expansion`},walkthrough:`Pop an arrival at time 4 for a vertex already finalized at 4.
It is an equal-cost duplicate, so keep the saved 4 and skip its edges.
Return [false,4].`,pythonWalkthrough:`Pop an arrival at time 4 for a vertex already finalized at 4.
It is an equal-cost duplicate, so keep the saved 4 and skip its edges.
Return [false,4].`,explanation:"Network Delay Time finalizes on the first cheapest pop. In contrast, a tentative best may be written on insertion and still needs expansion when its matching entry is popped.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`time = 4
finalized = 4
Output = [false, 4]`}],n=[{args:[4,4],want:[!1,4]},{args:[4,null],want:[!0,4]},{args:[8,4],want:[!1,4]}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
