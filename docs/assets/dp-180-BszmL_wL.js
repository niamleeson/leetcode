const t=`A points to B, the destination. Return the number of ways to finish starting at B, then starting at A.

hasRoad says whether the single possible road A to B exists. B is the destination.

**Examples**

\`\`\`text
hasRoad = true
Output = [1, 1]
\`\`\`

\`\`\`text
hasRoad = false
Output = [1, 0]
\`\`\``,e=[{title:"Follow one arrow",intuition:"Being at the destination already completes one route. A single road into it carries precisely that one possible completion.",approach:"Begin at the destination and use its count to answer at its predecessor.",hints:["Is being at the destination already a completed route?"],code:`function solve(hasRoad) {
    const atDestination = 1;
    const atStart = hasRoad ? atDestination : 0;
    return [atDestination, atStart];
}`,pythonCode:`def solve(hasRoad):
    atDestination = 1
    atStart = atDestination if hasRoad else 0
    return [atDestination, atStart]`,englishPseudocode:{javascript:`FUNCTION follow one arrow
    Count one completed route at the destination
    If the road exists, use that count at the start; otherwise use zero
    Return destination count followed by start count`,python:`FUNCTION follow one arrow
    Count one completed route at the destination
    If the road exists, use that count at the start; otherwise use zero
    Return destination count followed by start count`},walkthrough:`At B there is one way to finish without moving.
A has one road to B, so its one choice inherits B’s one finish.
Return [1, 1].`,pythonWalkthrough:`At B there is one way to finish without moving.
A has one road to B, so its one choice inherits B’s one finish.
Return [1, 1].`,explanation:"An empty continuation is one completed route at the finish, which allows the last road to contribute one.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`hasRoad = true
Output = [1, 1]`}],n=[{args:[!0],want:[1,1]},{args:[!1],want:[1,0]}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
