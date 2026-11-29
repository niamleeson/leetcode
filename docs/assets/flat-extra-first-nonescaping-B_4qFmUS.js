const n='The string road contains L, R and S. Starting from the left, how many consecutive L cars appear before the first different sign? An empty road has a run of length zero.\n\n**Examples**\n\n```text\nroad = "LLSL"\nOutput = 2\n```\n\n```text\nroad = "RR"\nOutput = 0\n```\n\n```text\nroad = "LLL"\nOutput = 3\n```',e=[{title:"Find where the leading escape run ends",intuition:"Only an uninterrupted run at the boundary qualifies.",hints:["Stop on the first R or S, even if another L appears later."],approach:"Start at the first sign and advance while the current sign is L.",explanation:"The cursor moves once for each leading L and stops as soon as the run ends.",code:`function solve(road) {
    let i = 0;
    while (i < road.length && road[i] === "L") i++;
    return i;
}`,pythonCode:`def solve(road):
    i = 0
    while i < len(road) and road[i] == "L":
        i += 1
    return i`,englishPseudocode:{javascript:`FUNCTION find where the leading escape run ends
    Begin at the first sign.
    While a sign remains and it points left:
        Leave that sign behind.
    Return how many signs you passed.`,python:`FUNCTION find where the leading escape run ends
    Begin at the first sign.
    While a sign remains and it points left:
        Leave that sign behind.
    Return how many signs you passed.`},walkthrough:"On LLSL, pass the L at index 0 and the L at 1. Index 2 is S, so stop and return 2. The L after S is outside this run.",pythonWalkthrough:"On LLSL, pass the L at index 0 and the L at 1. Index 2 is S, so stop and return 2. The L after S is outside this run.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of signs"},example:`road = "LLSL"
Output = 2`}],t=[{args:["LLSL"],want:2},{args:["RR"],want:0},{args:["LLL"],want:3}],a={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,a as default,n as descriptionMarkdown,e as solutions};
