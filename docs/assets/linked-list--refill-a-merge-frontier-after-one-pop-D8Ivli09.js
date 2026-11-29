const e=`An entry from source i was just removed from a minimum-priority queue and its node appended to the output. Its next node has value next or is null. Return the new entries to enqueue, each as [value,source]. Other sources remain in the queue.

**Examples**

\`\`\`text
i = 2
next = 5
Output = [[5, 2]]
\`\`\`

\`\`\`text
i = 0
next = null
Output = []
\`\`\``,n=[{title:"Refill a merge frontier after one pop",intuition:"Only the source that just lost its representative needs another entry. An exhausted source leaves the frontier.",approach:"Check the winning node’s successor and enqueue it with the same source if present.",hints:["Should the entry for an untouched chain be enqueued again?"],code:`function solve(i, next) {
    if (next === null) return [];
    return [[next, i]];
}`,pythonCode:`def solve(i, next):
    if next is None:
        return []
    return [[next, i]]`,englishPseudocode:{javascript:`FUNCTION refill a merge frontier after one pop
    If the winning node has no successor:
        Return no new entries
    Otherwise return its successor paired with the winning source ID`,python:`FUNCTION refill a merge frontier after one pop
    If the winning node has no successor:
        Return no new entries
    Otherwise return its successor paired with the winning source ID`},walkthrough:`1. Queue candidates are [1,2] and [4,0]. Entry [1,2] wins, and source 2 now exposes 5.
2. Leave [4,0] alone. Put [5,2] in the queue.
3. Return [[5,2]] as the new entries.`,pythonWalkthrough:`1. Queue candidates are [1,2] and [4,0]. Entry [1,2] wins, and source 2 now exposes 5.
2. Leave [4,0] alone. Put [5,2] in the queue.
3. Return [[5,2]] as the new entries.`,explanation:"Repeating one pop and at most one push keeps the frontier bounded by the number of sources.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`i = 2
next = 5
Output = [[5, 2]]`}],t=[{args:[2,5],want:[[5,2]]},{args:[0,null],want:[]}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
