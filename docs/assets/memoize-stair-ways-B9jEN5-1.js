const t=`Count the routes up a staircase using moves of one or two stairs. Now n can be any whole number from 0 to 40. Save previously calculated counts so a longer staircase stays practical.

**Examples**

\`\`\`text
n = 5  →  8
n = 30  →  1346269
n = 0  →  1
\`\`\``,n=[{title:"Save counts by remaining distance",code:`function countWays(n) {
    const memo = new Map();

    function count(left) {
        if (left <= 1) return 1;
        if (memo.has(left)) return memo.get(left);
        const ways = count(left - 1) + count(left - 2);
        memo.set(left, ways);
        return ways;
    }

    return count(n);
}`,pythonCode:`def count_ways(n):
    memo = {}

    def count(left):
        if left <= 1:
            return 1
        if left in memo:
            return memo[left]
        ways = count(left - 1) + count(left - 2)
        memo[left] = ways
        return ways

    return count(n)`,englishPseudocode:{javascript:`FUNCTION count the ways up the staircase, given its height
    Start with no saved counts

    FUNCTION count routes, given the distance still to climb
        If there are zero or one stairs left:
            Return one way to finish
        If this remaining distance already has a saved count:
            Return that count

        Count the routes after a one-stair move and the routes after a two-stair move
        Save their combined count under this remaining distance
        Return the combined count

    Return the route count for the full staircase`,python:`FUNCTION count the ways up the staircase, given its height
    Start with no saved counts

    FUNCTION count routes, given the distance still to climb
        If there are zero or one stairs left:
            Return one way to finish
        If this remaining distance already has a saved count:
            Return that count

        Count the routes after a one-stair move and the routes after a two-stair move
        Save their combined count under this remaining distance
        Return the combined count

    Return the route count for the full staircase`},intuition:"Two routes can leave exactly the same distance to climb. Their remaining choices are identical.",approach:"Keep the same two moves as plain DFS. Look up the remaining distance before exploring. Save its answer after adding the two child counts.",hints:["When two calls both have three stairs left, does the path they took to get there change their future choices?"],explanation:"The memo key is the number of stairs left. The smaller calls finish first, so the saved answer is complete when another call finds it. The memo belongs to this invocation of countWays.",walkthrough:`Start with an empty memo. Count 5 → count 4 → count 3 → count 2. These distances are all missing.
    Count 2 calls count 1, which returns 1, and count 0, which returns 1. Save 2 → 2 and return 2.
    Count 3 has its first result, 2. Count 1 returns 1. Save 3 → 3 and return 3.
    Count 4 has its first result, 3. Count 2 finds 2 in the memo and returns it. Save 4 → 5 and return 5.
Count 5 has its first result, 5. Count 3 finds 3 in the memo and returns it. Save 5 → 8 and return 8.
The starting call returns 8.`,pythonWalkthrough:`Start with an empty memo. Count 5 → count 4 → count 3 → count 2. These distances are all missing.
    Count 2 calls count 1, which returns 1, and count 0, which returns 1. Save 2 → 2 and return 2.
    Count 3 has its first result, 2. Count 1 returns 1. Save 3 → 3 and return 3.
    Count 4 has its first result, 3. Count 2 finds 2 in the memo and returns it. Save 4 → 5 and return 5.
Count 5 has its first result, 5. Count 3 finds 3 in the memo and returns it. Save 5 → 8 and return 8.
The starting call returns 8.`,timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1) memo and stack",variables:{N:"N is the number of stairs to climb."},timeComplexityBreakdown:{variables:"N is the number of stairs to climb.",phases:[{label:"Compute each remaining distance at most once",cost:"O(N + 1)"}],simplifications:["O(N + 1)"],note:"Each computed distance makes two calls and uses constant-time expected memo operations."},example:`n = 5  →  8
n = 30  →  1346269
n = 0  →  1`}],e={descriptionMarkdown:t,solutions:n};export{e as default,t as descriptionMarkdown,n as solutions};
