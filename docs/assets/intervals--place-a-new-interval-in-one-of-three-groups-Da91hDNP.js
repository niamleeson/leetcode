const e=`Given an existing closed interval and a new interval, return "before", "after", or "overlap" to describe where the existing interval lies relative to the new one.

**Examples**

\`\`\`text
old = [3, 5]
added = [5, 8]
Output = "overlap"
\`\`\`

\`\`\`text
old = [9, 10]
added = [2, 6]
Output = "after"
\`\`\`

\`\`\`text
old = [1, 2]
added = [3, 6]
Output = "before"
\`\`\``,t=[{title:"Place a new interval in one of three groups",intuition:"Only disjoint intervals can be copied straight to either side.",approach:"If the old interval ends before the new one begins, place it before. Otherwise merge them.",hints:["Strict gaps separate closed intervals."],code:`function solve(old, added) {
    if (old[1] < added[0]) return "before";
    if (old[0] > added[1]) return "after";
    return "overlap";
}`,pythonCode:`def solve(old, added):
    if old[1] < added[0]:
        return "before"
    if old[0] > added[1]:
        return "after"
    return "overlap"`,englishPseudocode:{javascript:`FUNCTION Place a new interval in one of three groups
    If the old interval ends before the new one begins, place it before.
    If the old interval starts after the new one ends, place it after.
    Otherwise merge them.`,python:`FUNCTION Place a new interval in one of three groups
    If the old interval ends before the new one begins, place it before.
    If the old interval starts after the new one ends, place it after.
    Otherwise merge them.`},walkthrough:`Old [3, 5], new [5, 8].
The old end touches the new start. Neither disjoint test holds, so they overlap.`,pythonWalkthrough:`Old [3, 5], new [5, 8].
The old end touches the new start. Neither disjoint test holds, so they overlap.`,explanation:"Sorted disjoint input forms a prefix before the insertion, a middle to merge, and a suffix after it.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`old = [3, 5]
added = [5, 8]
Output = "overlap"`}],n=[{args:[[3,5],[5,8]],want:"overlap"},{args:[[9,10],[2,6]],want:"after"},{args:[[1,2],[3,6]],want:"before"}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
