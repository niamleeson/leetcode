const e="You are already at the top. Return the number of ways to finish by taking no more moves.\n\n**Examples**\n\n```text\nremaining = 0\nOutput = 1\n```\n\n```text\nremaining = 1\nOutput = 0\n```",n=[{title:"Count an empty route",intuition:"With no moves permitted, a route is successful exactly when it has already reached the destination. Doing nothing is one sequence of moves.",approach:"Check whether the remaining distance is already zero.",hints:["What sequence of moves finishes without moving?"],code:`function solve(remaining) {
    if (remaining === 0) {
        return 1;
    }
    return 0;
}`,pythonCode:`def solve(remaining):
    if remaining == 0:
        return 1
    return 0`,englishPseudocode:{javascript:`FUNCTION count an empty route
    If the destination has already been reached:
        Count the single empty route
    Otherwise return zero because no moves are available`,python:`FUNCTION count an empty route
    If the destination has already been reached:
        Count the single empty route
    Otherwise return zero because no moves are available`},walkthrough:`The remaining distance is 0.
No movement is needed. Count the empty route once.
Return 1.`,pythonWalkthrough:`The remaining distance is 0.
No movement is needed. Count the empty route once.
Return 1.`,explanation:"Counting the empty route once lets a last move contribute a successful completion.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`remaining = 0
Output = 1`}],t=[{args:[0],want:1},{args:[1],want:0}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
