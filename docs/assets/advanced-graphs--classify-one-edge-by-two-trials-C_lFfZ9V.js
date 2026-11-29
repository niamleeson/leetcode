const e=`A connected graph has optimal spanning tree cost base. You are given the cheapest cost when excluding an edge and when forcing it first, using null for an impossible trial. Return critical, pseudo-critical or neither.

**Examples**

\`\`\`text
base = 5
excluded = 5
forced = 5
Output = "pseudo-critical"
\`\`\`

\`\`\`text
base = 5
excluded = null
forced = 5
Output = "critical"
\`\`\`

\`\`\`text
base = 5
excluded = 5
forced = 7
Output = "neither"
\`\`\``,t=[{title:"Classify one edge by two trials",intuition:"A critical edge is required in every minimum tree. A pseudo-critical edge can appear in one minimum tree while another minimum tree omits it.",approach:"Test exclusion first to detect required edges. Among the optional edges, test forcing the edge to establish membership in an optimal tree.",hints:["Which trial asks whether every optimal tree needs this edge?"],code:`function solve(base, excluded, forced) {
    if (excluded === null || excluded > base) return "critical";
    if (forced === base) return "pseudo-critical";
    return "neither";
}`,pythonCode:`def solve(base, excluded, forced):
    if excluded is None or excluded > base:
        return "critical"
    if forced == base:
        return "pseudo-critical"
    return "neither"`,englishPseudocode:{javascript:`FUNCTION classify one edge by two trials
    If exclusion disconnects the graph or raises the best cost:
        Return critical
    If forcing the edge still permits the original optimum:
        Return pseudo-critical
    Otherwise return neither`,python:`FUNCTION classify one edge by two trials
    If exclusion disconnects the graph or raises the best cost:
        Return critical
    If forcing the edge still permits the original optimum:
        Return pseudo-critical
    Otherwise return neither`},walkthrough:`Base 5, exclusion cost 5, forced cost 5.
Exclusion preserves an optimum, so the edge is optional.
Forcing also preserves an optimum, so return pseudo-critical.`,pythonWalkthrough:`Base 5, exclusion cost 5, forced cost 5.
Exclusion preserves an optimum, so the edge is optional.
Forcing also preserves an optimum, so return pseudo-critical.`,explanation:"To force an edge during Kruskal’s algorithm, merge its endpoints and count its weight before scanning the remaining sorted edges. To exclude it, skip it throughout the scan.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`base = 5
excluded = 5
forced = 5
Output = "pseudo-critical"`}],n=[{args:[5,5,5],want:"pseudo-critical"},{args:[5,null,5],want:"critical"},{args:[5,5,7],want:"neither"}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
