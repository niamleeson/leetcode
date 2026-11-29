const e='You receive airports in the order in which they ran out of departures and left the unfinished trail. Return the forward route. The input comes from a valid complete ticket traversal.\n\n**Examples**\n\n```text\nfinished = ["B", "A", "C", "A"]\nOutput = ["A", "C", "A", "B"]\n```\n\n```text\nfinished = ["JFK"]\nOutput = ["JFK"]\n```',t=[{title:"Read a route from finished airports",intuition:"The earliest airport to run out of work can be the final stop. A finish list is recorded in reverse route order.",approach:"Read the recorded finishes backward so completed detours appear in their forward travel order.",hints:["Does the earliest finished airport necessarily belong at the start of a trip?"],code:`function solve(finished) {
    const route = finished.slice();
    route.reverse();
    return route;
}`,pythonCode:`def solve(finished):
    route = finished.copy()
    route.reverse()
    return route`,englishPseudocode:{javascript:`FUNCTION read a route from finished airports
    Copy the finished airports
    Reverse their order and return the forward route`,python:`FUNCTION read a route from finished airports
    Copy the finished airports
    Reverse their order and return the forward route`},walkthrough:`Tickets A→B, A→C and C→A have produced the supplied finish list [B,A,C,A].
Read it from the last entry: A, then C, then A, then B.
Return ["A","C","A","B"]. This preserves the detour and ends at B.`,pythonWalkthrough:`Tickets A→B, A→C and C→A have produced the supplied finish list [B,A,C,A].
Read it from the last entry: A, then C, then A, then B.
Return ["A","C","A","B"]. This preserves the detour and ends at B.`,explanation:"Exhausting departures before recording an airport places its completed detours in front of the onward leg after reversal.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of finished airport entries. Space includes the returned route."},example:`finished = ["B", "A", "C", "A"]
Output = ["A", "C", "A", "B"]`}],r=[{args:[["B","A","C","A"]],want:["A","C","A","B"]},{args:[["JFK"]],want:["JFK"]}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
