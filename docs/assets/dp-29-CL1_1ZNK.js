const t="Reuse the legal branches and return their smallest successful move count. Target 6 takes two jumps, while target 1 is unreachable.\n\n**Examples**\n\n```text\ndistance = 6\nOutput = 2\n```\n\n```text\ndistance = 1\nOutput = null\n```\n\n```text\ndistance = 0\nOutput = 0\n```",e=[{title:"Find the fewest jumps",intuition:"Every legal first jump costs one. Minimize only among continuations that reach the target. Return null when there is no exact finish.",approach:"Explore each legal first jump and keep the least total among successful completions.",hints:["When does a later cost qualify as a candidate minimum?"],code:`function solve(distance) {
    if (distance === 0) {
        return 0;
    }
    let best = null;
    for (const jump of [2, 3]) {
        if (jump <= distance) {
            const rest = solve(distance - jump);
            if (rest !== null) {
                if (best === null || rest + 1 < best) {
                    best = rest + 1;
                }
            }
        }
    }
    return best;
}`,pythonCode:`def solve(distance):
    if distance == 0:
        return 0
    best = None
    for jump in [2, 3]:
        if jump <= distance:
            rest = solve(distance - jump)
            if rest is not None:
                if best is None or rest + 1 < best:
                    best = rest + 1
    return best`,englishPseudocode:{javascript:`FUNCTION find the fewest jumps
    If finished, return zero remaining jumps
    Start with no successful answer
    For each jump that fits:
        Ask for the fewest jumps over the remaining distance
        If that route exists, keep its cost plus one when cheaper
    Return the best successful count`,python:`FUNCTION find the fewest jumps
    If finished, return zero remaining jumps
    Start with no successful answer
    For each jump that fits:
        Ask for the fewest jumps over the remaining distance
        If that route exists, keep its cost plus one when cheaper
    Return the best successful count`},walkthrough:`For target 6, first try a 2. From 4 the 2–2 continuation takes two more jumps; jumping 3 from 4 gets stuck at 1. This first choice costs 3.
First try a 3. From 3 a jump of 2 gets stuck at 1, while a jump of 3 finishes. This first choice costs 2.
Return 2.`,pythonWalkthrough:`For target 6, first try a 2. From 4 the 2–2 continuation takes two more jumps; jumping 3 from 4 gets stuck at 1. This first choice costs 3.
First try a 3. From 3 a jump of 2 gets stuck at 1, while a jump of 3 finishes. This first choice costs 2.
Return 2.`,explanation:"Every completion has a first move, so choosing the cheapest complete candidate gives the global minimum.",timeComplexity:"O(2^N)",spaceComplexity:"O(N)",variables:{N:"Target distance."},example:`distance = 6
Output = 2`}],n=[{args:[6],want:2},{args:[1],want:null},{args:[0],want:0}],s={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,s as default,t as descriptionMarkdown,e as solutions};
