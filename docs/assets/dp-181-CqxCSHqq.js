const t=`A can lead to B or C. You are given 1 route home from B and 2 from C. Return the number of routes home from A.

viaB and viaC are the supplied counts from the two different neighboring stops.

**Examples**

\`\`\`text
viaB = 1
viaC = 2
Output = 3
\`\`\`

\`\`\`text
viaB = 0
viaC = 2
Output = 2
\`\`\``,e=[{title:"Choose between two outgoing roads",intuition:"Routes taking different first roads belong to disjoint groups, even if the roads meet farther on.",approach:"Add the supplied continuation counts for the separate outgoing roads.",hints:["Group routes by their first road out of A."],code:`function solve(viaB, viaC) {
    return viaB + viaC;
}`,pythonCode:`def solve(viaB, viaC):
    return viaB + viaC`,englishPseudocode:{javascript:`FUNCTION choose between two outgoing roads
    Count every completion available after taking the road to B
    Add every completion available after taking the road to C
    Return the total for the starting stop`,python:`FUNCTION choose between two outgoing roads
    Count every completion available after taking the road to B
    Add every completion available after taking the road to C
    Return the total for the starting stop`},walkthrough:`B contributes 1 route.
C contributes 2.
Each route leaves A on exactly one of those roads.
Return 1 + 2 = 3.`,pythonWalkthrough:`B contributes 1 route.
C contributes 2.
Each route leaves A on exactly one of those roads.
Return 1 + 2 = 3.`,explanation:"The first road separates the two sets of routes even when roads later meet again.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`viaB = 1
viaC = 2
Output = 3`}],o=[{args:[1,2],want:3},{args:[0,2],want:2}],n={descriptionMarkdown:t,solutions:e,cases:o};export{o as cases,n as default,t as descriptionMarkdown,e as solutions};
