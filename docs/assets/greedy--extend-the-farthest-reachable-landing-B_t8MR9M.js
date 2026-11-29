const e=`You can already reach every index through farthest. At index i you can jump forward up to reach places. Return the new farthest reachable index.

**Examples**

\`\`\`text
farthest = 3
i = 2
reach = 4
Output = 6
\`\`\`

\`\`\`text
farthest = 1
i = 2
reach = 7
Output = 1
\`\`\``,t=[{title:"Extend the farthest reachable landing",intuition:"A launch point contributes only if you can stand on it.",approach:"If the launch point is out of reach, keep the old edge. Otherwise return whichever extends farther, the old edge or this jump.",hints:["Check whether you can reach the launch point first."],code:`function solve(farthest, i, reach) {
    if (i > farthest) return farthest;
    return Math.max(farthest, i + reach);
}`,pythonCode:`def solve(farthest, i, reach):
    if i > farthest:
        return farthest
    return max(farthest, i + reach)`,englishPseudocode:{javascript:`FUNCTION Extend the farthest reachable landing
    If the launch point is out of reach, keep the old edge.
    Otherwise return whichever extends farther, the old edge or this jump.`,python:`FUNCTION Extend the farthest reachable landing
    If the launch point is out of reach, keep the old edge.
    Otherwise return whichever extends farther, the old edge or this jump.`},walkthrough:`Reachable through 3, we can stand at 2.
A jump of up to 4 from there extends the edge to 6.`,pythonWalkthrough:`Reachable through 3, we can stand at 2.
A jump of up to 4 from there extends the edge to 6.`,explanation:"All jump distances up to the maximum are allowed, so the reachable indices form one continuous prefix.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`farthest = 3
i = 2
reach = 4
Output = 6`}],n=[{args:[3,2,4],want:6},{args:[1,2,7],want:1}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
