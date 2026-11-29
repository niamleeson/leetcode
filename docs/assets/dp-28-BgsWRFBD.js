const n="For a target of 3, compare a first jump of two with a first jump of three. Identify which branch supplies a usable jump count.\n\n**Examples**\n\n```text\ndistance = 3\nOutput = [null, 1]\n```\n\n```text\ndistance = 4\nOutput = [2, null]\n```\n\n```text\ndistance = 1\nOutput = [null, null]\n```",e=[{title:"Recognize an impossible minimum",intuition:"An impossible branch has no jump count. Zero means that a legal route has already finished. Return the counts after starting with 2 and with 3, including the first move; null marks impossibility.",approach:"Evaluate each proposed first jump separately and keep a missing value when it cannot finish.",hints:["Should a dead end get the same numerical cost as being finished?"],code:`function solve(distance) {
    function fewest(left) {
        if (left === 0) {
            return 0;
        }
        let best = null;
        for (const jump of [2, 3]) {
            if (jump <= left) {
                const rest = fewest(left - jump);
                if (rest !== null) {
                    if (best === null || rest + 1 < best) {
                        best = rest + 1;
                    }
                }
            }
        }
        return best;
    }
    const branches = [];
    for (const first of [2, 3]) {
        let cost = null;
        if (first <= distance) {
            let rest = fewest(distance - first);
            if (rest !== null) {
                cost = 1 + rest;
            }
        }
        branches.push(cost);
    }
    return branches;
}`,pythonCode:`def solve(distance):
    def fewest(left):
        if left == 0:
            return 0
        best = None
        for jump in [2, 3]:
            if jump <= left:
                rest = fewest(left - jump)
                if rest is not None:
                    if best is None or rest + 1 < best:
                        best = rest + 1
        return best

    branches = []
    for first in [2, 3]:
        cost = None
        if first <= distance:
            rest = fewest(distance - first)
            if rest is not None:
                cost = 1 + rest
        branches.append(cost)
    return branches`,englishPseudocode:{javascript:`FUNCTION recognize an impossible minimum
    FUNCTION find a usable minimum from here
        If at the target, return zero more jumps
        For each jump that fits:
            If its continuation finishes, compare its cost plus one with the best found
        Return the best cost, or no answer if no branch succeeds
    For each possible first move:
        Record its full cost when it fits and finishes
        Otherwise record no answer
    Return the two branch costs`,python:`FUNCTION recognize an impossible minimum
    FUNCTION find a usable minimum from here
        If at the target, return zero more jumps
        For each jump that fits:
            If its continuation finishes, compare its cost plus one with the best found
        Return the best cost, or no answer if no branch succeeds
    For each possible first move:
        Record its full cost when it fits and finishes
        Otherwise record no answer
    Return the two branch costs`},walkthrough:`For target 3, first jumping 2 leaves 1. Neither jump fits, so this branch has no answer.
First jumping 3 leaves 0. It needs zero extra jumps, so its full cost is 1.
Return [null, 1].`,pythonWalkthrough:`For target 3, first jumping 2 leaves 1. Neither jump fits, so this branch has no answer.
First jumping 3 leaves 0. It needs zero extra jumps, so its full cost is 1.
Return [null, 1].`,explanation:"Keeping the two branch costs visible explains why an impossible route must never win a minimum comparison.",timeComplexity:"O(2^N)",spaceComplexity:"O(N)",variables:{N:"Target distance."},example:`distance = 3
Output = [null, 1]`}],t=[{args:[3],want:[null,1]},{args:[4],want:[2,null]},{args:[1],want:[null,null]}],s={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,s as default,n as descriptionMarkdown,e as solutions};
