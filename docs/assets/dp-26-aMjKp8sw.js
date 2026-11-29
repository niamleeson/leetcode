const e="Using jumps of two or three, return whether you can land exactly on targets 1, 4 and 6. An empty jump sequence succeeds at distance zero.\n\n**Examples**\n\n```text\ndistance = 4\nOutput = true\n```\n\n```text\ndistance = 1\nOutput = false\n```\n\n```text\ndistance = 6\nOutput = true\n```",n=[{title:"Reach an exact distance",intuition:"An exact landing needs only one successful branch. Positive distances with no legal move fail.",approach:"Try each jump that fits and stop at the first branch that reaches zero distance.",hints:["When can the search stop immediately with yes?"],code:`function solve(distance) {
    if (distance === 0) {
        return true;
    }
    for (const jump of [2, 3]) {
        if (jump <= distance && solve(distance - jump)) {
            return true;
        }
    }
    return false;
}`,pythonCode:`def solve(distance):
    if distance == 0:
        return True
    for jump in [2, 3]:
        if jump <= distance and solve(distance - jump):
            return True
    return False`,englishPseudocode:{javascript:`FUNCTION reach an exact distance
    If already at the target, return true
    For each legal jump length:
        If it fits and its continuation succeeds, return true
    Return false when all choices fail`,python:`FUNCTION reach an exact distance
    If already at the target, return true
    For each legal jump length:
        If it fits and its continuation succeeds, return true
    Return false when all choices fail`},walkthrough:`For distance 4 try jumping 2, leaving 2.
From 2 jump 2 and reach 0, where the empty continuation succeeds.
Both waiting calls return true. The route is [2, 2].`,pythonWalkthrough:`For distance 4 try jumping 2, leaving 2.
From 2 jump 2 and reach 0, where the empty continuation succeeds.
Both waiting calls return true. The route is [2, 2].`,explanation:"If every legal branch fails, there is no possible first jump for a successful route.",timeComplexity:"O(2^N)",spaceComplexity:"O(N)",variables:{N:"Requested jump distance. Time is an upper bound on the branching search."},example:`distance = 4
Output = true`}],t=[{args:[4],want:!0},{args:[1],want:!1},{args:[6],want:!0},{args:[0],want:!0}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
