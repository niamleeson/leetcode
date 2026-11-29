const t=`Interval start times are sorted. All starts before index i have already entered the candidate pool for earlier queries. Given a new query q at least as large as the last one, return the first index still waiting to enter.

**Examples**

\`\`\`text
starts = [1, 3, 4, 8]
i = 1
q = 4
Output = 3
\`\`\`

\`\`\`text
starts = [2, 2]
i = 0
q = 1
Output = 0
\`\`\`

\`\`\`text
starts = [1, 2]
i = 1
q = 5
Output = 2
\`\`\``,e=[{title:"Admit intervals as a query advances",intuition:"The next unprocessed start divides the intervals already admitted from those still too far right.",approach:"While the next interval has started by this query. Return the first unprocessed index, which may be the end of the list.",hints:["Queries arriving in order never need to reconsider an unstarted interval to the left of the cursor."],code:`function solve(starts, i, q) {
    while (i < starts.length && starts[i] <= q) i++;
    return i;
}`,pythonCode:`def solve(starts, i, q):
    while i < len(starts) and starts[i] <= q:
        i += 1
    return i`,englishPseudocode:{javascript:`FUNCTION Admit intervals as a query advances
    While the next interval has started by this query:
        Admit that interval and advance past it.
    Return the first unprocessed index, which may be the end of the list.`,python:`FUNCTION Admit intervals as a query advances
    While the next interval has started by this query:
        Admit that interval and advance past it.
    Return the first unprocessed index, which may be the end of the list.`},walkthrough:`For starts [1, 3, 4, 8], index 1 is next.
Query 4 admits starts 3 and 4. Start 8 must wait, so the new index is 3.`,pythonWalkthrough:`For starts [1, 3, 4, 8], index 1 is next.
Query 4 admits starts 3 and 4. Start 8 must wait, so the new index is 3.`,explanation:"The full sweep pushes each newly admitted interval into a heap, then removes expired winners. The admission cursor never moves backward.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of start times."},example:`starts = [1, 3, 4, 8]
i = 1
q = 4
Output = 3`}],n=[{args:[[1,3,4,8],1,4],want:3},{args:[[2,2],0,1],want:0},{args:[[1,2],1,5],want:2}],s={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,s as default,t as descriptionMarkdown,e as solutions};
