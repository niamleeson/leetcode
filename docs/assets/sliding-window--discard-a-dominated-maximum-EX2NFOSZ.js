const e=`An older candidate and a newly arriving value both belong to the current window. Return whether the older candidate can be discarded forever, using the newer candidate to break ties.

**Examples**

\`\`\`text
older = 5
incoming = 5
Output = true
\`\`\`

\`\`\`text
older = 7
incoming = 4
Output = false
\`\`\``,n=[{title:"Discard a dominated maximum",intuition:"The newer value stays in the window at least as long as the older value. If it is equally large or larger, the older one is unnecessary.",approach:"Compare the two candidates.",hints:["When equal values expire on different days, which one lasts longer?"],code:`function solve(older, incoming) {
    return older <= incoming;
}`,pythonCode:`def solve(older, incoming):
    return older <= incoming`,englishPseudocode:{javascript:`FUNCTION discard a dominated maximum
    Compare the two candidates
    Return true when the newer value is at least as large`,python:`FUNCTION discard a dominated maximum
    Compare the two candidates
    Return true when the newer value is at least as large`},walkthrough:`An older candidate has value 5. The arriving value is also 5.
Both give the same maximum today. The newer 5 expires later.
Return true.`,pythonWalkthrough:`An older candidate has value 5. The arriving value is also 5.
Both give the same maximum today. The newer 5 expires later.
Return true.`,explanation:"Repeating this comparison at the back leaves candidates in decreasing value order. The front then gives the window maximum.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`older = 5
incoming = 5
Output = true`}],a=[{args:[5,5],want:!0},{args:[7,4],want:!1}],t={descriptionMarkdown:e,solutions:n,cases:a};export{a as cases,t as default,e as descriptionMarkdown,n as solutions};
