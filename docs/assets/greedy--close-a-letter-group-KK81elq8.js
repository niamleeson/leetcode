const e=`You scanned through index i. The letters seen in this group occur as late as end. The new letter occurs last at last. Decide whether the group can end at i. Assume end and last are valid last occurrences for this scan.

**Examples**

\`\`\`text
i = 2
end = 2
last = 4
Output = false
\`\`\`

\`\`\`text
i = 4
end = 4
last = 4
Output = true
\`\`\``,t=[{title:"Close a letter group",intuition:"Each encountered letter keeps the group open until its final occurrence.",approach:"Extend the required boundary to include the new letter. Return whether the scan has reached that boundary.",hints:["Every letter already inside must finish inside."],code:`function solve(i, end, last) {
    return i === Math.max(end, last);
}`,pythonCode:`def solve(i, end, last):
    return i == max(end, last)`,englishPseudocode:{javascript:`FUNCTION Close a letter group
    Extend the required boundary to include the new letter.
    Return whether the scan has reached that boundary.`,python:`FUNCTION Close a letter group
    Extend the required boundary to include the new letter.
    Return whether the scan has reached that boundary.`},walkthrough:`At index 2, a previous letter requires index 2.
The new letter last appears at 4, so the group must stay open.`,pythonWalkthrough:`At index 2, a previous letter requires index 2.
The new letter last appears at 4, so the group must stay open.`,explanation:"The first index satisfying every last occurrence is the earliest safe cut and leaves the largest possible remaining suffix.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`i = 2
end = 2
last = 4
Output = false`}],n=[{args:[2,2,4],want:!1},{args:[4,4,4],want:!0}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
