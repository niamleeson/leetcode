const e="A stair move climbs one or two steps. Return how many ordered routes reach exactly n steps, with n between zero and twenty. Staying at zero is one route. Cache results for repeated remaining distances.\n\n**Examples**\n\n```text\nn = 4\nOutput = 5\n```\n\n```text\nn = 0\nOutput = 1\n```",t=[{title:"Count complete climbs with a saved-answer table",intuition:"Once you know the remaining distance, the history of the route no longer affects the choices ahead.",hints:["Which call would be solved twice when counting four steps without a cache?"],approach:"Group complete climbs by their first move. Save the result for each remaining distance.",explanation:"The two possible first moves are disjoint, so their counts add. Memoization reuses exactly the same subproblem.",code:`function solve(n) {
    const saved = new Map([[0, 1], [1, 1]]);
    function count(left) {
        if (saved.has(left)) return saved.get(left);
        const ways = count(left - 1) + count(left - 2);
        saved.set(left, ways);
        return ways;
    }
    return count(n);
}`,pythonCode:`def solve(n):
    saved = {0: 1, 1: 1}
    def count(left):
        if left in saved:
            return saved[left]
        ways = count(left - 1) + count(left - 2)
        saved[left] = ways
        return ways
    return count(n)`,englishPseudocode:{javascript:`FUNCTION count complete climbs with a saved-answer table
    Save the one known route for zero steps and for one step
    FUNCTION count a remaining distance:
        Return a previously saved result when available
        Count routes beginning with each possible first move
        Add the two counts, save the sum, and return it
    Ask for the original distance`,python:`FUNCTION count complete climbs with a saved-answer table
    Save the one known route for zero steps and for one step
    FUNCTION count a remaining distance:
        Return a previously saved result when available
        Count routes beginning with each possible first move
        Add the two counts, save the sum, and return it
    Ask for the original distance`},walkthrough:"Start with counts 0→1 and 1→1. To count 4, first count 3. Inside 3, count 2 as 1+1=2, then count 3 as 2+1=3. Back at 4, read the saved 2 rather than recomputing it. Save and return 3+2=5.",pythonWalkthrough:"Start with counts 0→1 and 1→1. To count 4, first count 3. Inside 3, count 2 as 1+1=2, then count 3 as 2+1=3. Back at 4, read the saved 2 rather than recomputing it. Save and return 3+2=5.",timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1)",variables:{N:"number of steps in the requested climb"},example:`n = 4
Output = 5`}],n=[{args:[4],want:5},{args:[0],want:1}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
