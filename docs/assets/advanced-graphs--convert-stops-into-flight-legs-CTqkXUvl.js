const t="Given a nonnegative limit on intermediate stops, return the maximum number of flight legs a route may take.\n\n**Examples**\n\n```text\nstops = 2\nOutput = 3\n```\n\n```text\nstops = 0\nOutput = 1\n```",e=[{title:"Convert stops into flight legs",intuition:"Intermediate stops count only the airports between the departure airport and the destination.",approach:"Count one leg to the first stop and one leg leaving each intermediate stop toward the destination.",hints:["How many flights does a direct route take?"],code:`function solve(stops) {
    return stops + 1;
}`,pythonCode:`def solve(stops):
    return stops + 1`,englishPseudocode:{javascript:`FUNCTION convert stops into flight legs
    Allow one flight even when no intermediate stop is permitted
    Include one additional flight for each allowed intermediate stop
    Return the total number of flights`,python:`FUNCTION convert stops into flight legs
    Allow one flight even when no intermediate stop is permitted
    Include one additional flight for each allowed intermediate stop
    Return the total number of flights`},walkthrough:`Two stops allow the route A to B to C to D.
B and C are intermediate stops, and the route has three flight legs.
Return 3.`,pythonWalkthrough:`Two stops allow the route A to B to C to D.
B and C are intermediate stops, and the route has three flight legs.
Return 3.`,explanation:"The edge budget used in a dynamic program counts the flights themselves.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`stops = 2
Output = 3`}],n=[{args:[2],want:3},{args:[0],want:1}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
