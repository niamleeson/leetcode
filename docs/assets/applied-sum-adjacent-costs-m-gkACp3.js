const t="A car visits positions on a straight number line in the given order. Return the total distance between consecutive stops. The first stop is the starting position. Fewer than two stops give zero.\n\n**Examples**\n\n```text\nstops = [2, 7, 4]\nOutput = 8\n```\n\n```text\nstops = [6]\nOutput = 0\n```",e=[{title:"Total the travel along a route",intuition:"The trip breaks into neighboring pairs. Every leg shares its destination with the start of the next leg.",approach:"Begin with distance zero. For every stop after the first: Add the distance from the preceding stop. Return the accumulated distance.",hints:["Skip the first stop when charging for arrival from the previous one."],code:`function solve(stops) {
    let distance = 0;
    for (let i = 1; i < stops.length; i++) distance += Math.abs(stops[i] - stops[i - 1]);
    return distance;
}`,pythonCode:`def solve(stops):
    distance = 0
    for i in range(1, len(stops)):
        distance += abs(stops[i] - stops[i - 1])
    return distance`,englishPseudocode:{javascript:`FUNCTION Total the travel along a route with stops
    Begin with distance zero.
    For every stop after the first:
        Add the distance from the preceding stop.
    Return the accumulated distance.`,python:`FUNCTION Total the travel along a route with stops
    Begin with distance zero.
    For every stop after the first:
        Add the distance from the preceding stop.
    Return the accumulated distance.`},walkthrough:`1. Travel from 2 to 7 costs 5.
2. Travel from 7 back to 4 costs 3.
3. Return 5 + 3 = 8.`,pythonWalkthrough:`1. Travel from 2 to 7 costs 5.
2. Travel from 7 back to 4 costs 3.
3. Return 5 + 3 = 8.`,explanation:"Each neighboring pair represents one physical leg, so summing their contributions counts each leg exactly once.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of stops"},example:`stops = [2, 7, 4]
Output = 8`}],n=[{args:[[2,7,4]],want:8},{args:[[6]],want:0},{args:[[]],want:0}],s={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,s as default,t as descriptionMarkdown,e as solutions};
