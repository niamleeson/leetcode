const e=`The car carries onboard riders just before a stop. Given the numbers exiting and entering there, return [load after exits,load after entries].

**Examples**

\`\`\`text
onboard = 3
exits = 2
enters = 3
Output = [1, 4]
\`\`\`

\`\`\`text
onboard = 2
exits = 2
enters = 0
Output = [0, 0]
\`\`\``,t=[{title:"Expire riders at a shared stop",intuition:"Seats freed at a stop are available for pickups at that same stop.",approach:"Apply departures before arrivals at a shared location.",hints:["Treat a trip as occupying seats up to its drop-off, excluding that endpoint."],code:`function solve(onboard, exits, enters) {
    let afterExits = onboard - exits;
    return [afterExits, afterExits + enters];
}`,pythonCode:`def solve(onboard, exits, enters):
    afterExits = onboard-exits
    return [afterExits,afterExits+enters]`,englishPseudocode:{javascript:`FUNCTION process one shared stop
    Let the exiting riders leave
    Then board the new riders
    Return both loads in order`,python:`FUNCTION process one shared stop
    Let the exiting riders leave
    Then board the new riders
    Return both loads in order`},walkthrough:`1. A car arrives with 3 riders. Two exit, leaving 1.
2. Then three enter, bringing the load to 4.
3. Return [1,4].`,pythonWalkthrough:`1. A car arrives with 3 riders. Two exit, leaving 1.
2. Then three enter, bringing the load to 4.
3. Return [1,4].`,explanation:"When sorting trips by pickup, a heap of drop-offs can remove all finished trips before each pickup.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`onboard = 3
exits = 2
enters = 3
Output = [1, 4]`}],r=[{args:[3,2,3],want:[1,4]},{args:[2,2,0],want:[0,0]}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
