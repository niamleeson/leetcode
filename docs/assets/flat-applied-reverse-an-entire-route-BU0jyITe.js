const e=`Start and target each contain two strictly positive coordinates. A move adds the larger current coordinate to either coordinate. Return the fewest moves to reach target, or −1 if impossible.

**Examples**

\`\`\`text
start = [1, 3]
target = [4, 3]
Output = 1
\`\`\`

\`\`\`text
start = [1, 1]
target = [3, 1]
Output = -1
\`\`\``,t=[{title:"Trace forced moves back to a positive start",intuition:"The larger coordinate after a move identifies the changed axis. Its size relative to the unchanged axis determines which arithmetic operation to undo.",approach:"Begin at the target and work back while both coordinates remain large enough. Stop successfully at the start. An equal pair elsewhere has no positive predecessor. Undo the larger coordinate because it must have changed last. If it is less than twice the other coordinate, subtract the unchanged coordinate. Otherwise undo a doubling, rejecting an odd result. Count each successful undo. Return failure if you cross either starting coordinate.",hints:["The larger coordinate after a move identifies the changed axis. Its size relative to the unchanged axis determines which arithmetic operation to undo."],code:`function solve(start, target) {
    const [sx, sy] = start;
    let [x, y] = target;
    let moves = 0;
    while (x >= sx && y >= sy) {
        if (x === sx && y === sy) return moves;
        if (x === y) return -1;
        const undoX = x > y;
        const larger = Math.max(x, y), smaller = Math.min(x, y);
        let old;
        if (larger < 2 * smaller) old = larger - smaller;
        else {
            if (larger % 2) return -1;
            old = larger / 2;
        }
        if (undoX) x = old;
        else y = old;
        moves++;
    }
    return -1;
}`,pythonCode:`def solve(start, target):
    sx, sy = start
    x, y = target
    moves = 0
    while x >= sx and y >= sy:
        if (x, y) == (sx, sy):
            return moves
        if x == y:
            return -1
        larger, smaller = max(x, y), min(x, y)
        if larger < 2 * smaller:
            old = larger - smaller
        else:
            if larger % 2:
                return -1
            old = larger // 2
        if x > y:
            x = old
        else:
            y = old
        moves += 1
    return -1`,englishPseudocode:{javascript:`FUNCTION Trace forced moves back to a positive start
    Begin at the target and work back while both coordinates remain large enough.
        Stop successfully at the start. An equal pair elsewhere has no positive predecessor.
        Undo the larger coordinate because it must have changed last.
        If it is less than twice the other coordinate, subtract the unchanged coordinate.
        Otherwise undo a doubling, rejecting an odd result.
        Count each successful undo.
    Return failure if you cross either starting coordinate.`,python:`FUNCTION Trace forced moves back to a positive start
    Begin at the target and work back while both coordinates remain large enough.
        Stop successfully at the start. An equal pair elsewhere has no positive predecessor.
        Undo the larger coordinate because it must have changed last.
        If it is less than twice the other coordinate, subtract the unchanged coordinate.
        Otherwise undo a doubling, rejecting an odd result.
        Count each successful undo.
    Return failure if you cross either starting coordinate.`},walkthrough:`1. Starting at target [4,3], the larger coordinate is x. Since 4 is less than twice 3, subtract 3 to restore x to 1.
2. The predecessor [1,3] is exactly the start. Return one move.`,pythonWalkthrough:`1. Starting at target [4,3], the larger coordinate is x. Since 4 is less than twice 3, subtract 3 to restore x to 1.
2. The predecessor [1,3] is exactly the start. Return one move.`,explanation:"If the old changed coordinate was smaller than its neighbor, the move added that neighbor. Otherwise the changed coordinate doubled. The resulting ranges touch only at twice the neighbor, where both inverses coincide. Every valid predecessor is therefore forced.",timeComplexity:"O(log M)",spaceComplexity:"O(1)",variables:{M:"larger target coordinate; each undo reduces the coordinate sum by at least a constant fraction"},example:`start = [1, 3]
target = [4, 3]
Output = 1`}],n=[{args:[[1,3],[4,3]],want:1},{args:[[1,1],[3,1]],want:-1},{args:[[1,1],[1,1]],want:0},{args:[[1,1],[1,2]],want:1}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
