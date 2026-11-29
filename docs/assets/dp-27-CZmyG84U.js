const t="For the same jumps, return the number of ordered routes to 6. Compare the routes [3, 3] and [2, 2, 2].\n\n**Examples**\n\n```text\ndistance = 6\nOutput = 2\n```\n\n```text\ndistance = 5\nOutput = 2\n```\n\n```text\ndistance = 1\nOutput = 0\n```",e=[{title:"Count the successful routes",intuition:"Count successful jump sequences by their first jump. An exact finish adds one completion and a dead end adds zero.",approach:"Add all successful continuations instead of stopping at one.",hints:["Unlike a yes-or-no search, what must happen after the first success?"],code:`function solve(distance) {
    if (distance === 0) {
        return 1;
    }
    let total = 0;
    for (const jump of [2, 3]) {
        if (jump <= distance) {
            total += solve(distance - jump);
        }
    }
    return total;
}`,pythonCode:`def solve(distance):
    if distance == 0:
        return 1
    total = 0
    for jump in [2, 3]:
        if jump <= distance:
            total += solve(distance - jump)
    return total`,englishPseudocode:{javascript:`FUNCTION count the successful routes
    If exactly at the target, return one completed route
    Start with no routes
    For each jump that fits:
        Add the number of routes from the distance left
    Return the total`,python:`FUNCTION count the successful routes
    If exactly at the target, return one completed route
    Start with no routes
    For each jump that fits:
        Add the number of routes from the distance left
    Return the total`},walkthrough:`At distance 6, try 2 first. From 4, another 2 leaves 2, then 2 finishes; taking 3 from 4 leaves a dead end at 1. This branch gives 1.
Try 3 first. From 3 a 2 leaves a dead end, while 3 finishes. This branch also gives 1.
Return 2 routes: [2, 2, 2] and [3, 3].`,pythonWalkthrough:`At distance 6, try 2 first. From 4, another 2 leaves 2, then 2 finishes; taking 3 from 4 leaves a dead end at 1. This branch gives 1.
Try 3 first. From 3 a 2 leaves a dead end, while 3 finishes. This branch also gives 1.
Return 2 routes: [2, 2, 2] and [3, 3].`,explanation:"Each different order of first moves occupies a separate branch in the count.",timeComplexity:"O(2^N)",spaceComplexity:"O(N)",variables:{N:"Target distance."},example:`distance = 6
Output = 2`}],n=[{args:[6],want:2},{args:[5],want:2},{args:[1],want:0},{args:[0],want:1}],s={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,s as default,t as descriptionMarkdown,e as solutions};
