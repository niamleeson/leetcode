const n="Allow only one-stair moves. Use the count for zero stairs to return the count for one stair.\n\n**Examples**\n\n```text\nremaining = 1\nOutput = 1\n```\n\n```text\nremaining = 0\nOutput = 1\n```\n\n```text\nremaining = 2\nOutput = 0\n```",e=[{title:"Count a single possible move",intuition:"When at most one one-stair move is available, its only continuation must already be at the destination. Inputs are nonnegative distances.",approach:"When a move is needed, take one step and test whether it finishes.",hints:["Where must the single allowed step land?"],code:`function solve(remaining) {
    function finish(distance) {
        if (distance === 0) {
            return 1;
        }
        return 0;
    }
    if (remaining === 0) {
        return finish(0);
    }
    return finish(remaining - 1);
}`,pythonCode:`def solve(remaining):
    def finish(distance):
        if distance == 0:
            return 1
        return 0
    if remaining == 0:
        return finish(0)
    return finish(remaining - 1)`,englishPseudocode:{javascript:`FUNCTION count a single possible move
    FUNCTION count routes after the move is spent
        Return one if at the top, otherwise zero
    If already at the top, count the empty route
    Otherwise take the single permitted step and count its completions`,python:`FUNCTION count a single possible move
    FUNCTION count routes after the move is spent
        Return one if at the top, otherwise zero
    If already at the top, count the empty route
    Otherwise take the single permitted step and count its completions`},walkthrough:`Start one stair away.
Take one step. The distance left is 0.
The finish check counts the empty continuation. Return 1.`,pythonWalkthrough:`Start one stair away.
Take one step. The distance left is 0.
The finish check counts the empty continuation. Return 1.`,explanation:"This version permits at most one move; being two stairs away leaves one stair unfinished.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`remaining = 1
Output = 1`}],t=[{args:[1],want:1},{args:[0],want:1},{args:[2],want:0}],i={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,i as default,n as descriptionMarkdown,e as solutions};
