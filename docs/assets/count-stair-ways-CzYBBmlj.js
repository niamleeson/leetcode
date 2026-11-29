const t=`Given n stairs, return how many sequences of one-stair and two-stair moves reach the top exactly. Different orders count separately. Use plain recursion for this small version, where n is between 0 and 10.

**Examples**

\`\`\`text
n = 3  →  3
n = 0  →  1
\`\`\``,e=[{title:"Add the counts from both moves",code:`function countWays(n) {
    if (n <= 1) return 1;
    const oneStep = countWays(n - 1);
    const twoSteps = countWays(n - 2);
    return oneStep + twoSteps;
}`,pythonCode:`def count_ways(n):
    if n <= 1:
        return 1
    one_step = count_ways(n - 1)
    two_steps = count_ways(n - 2)
    return one_step + two_steps`,englishPseudocode:{javascript:`FUNCTION count the ways to climb the remaining stairs
    If there are zero or one stairs left:
        Return one way to finish

    Count the routes whose first move climbs one stair
    Count the routes whose first move climbs two stairs
    Return the combined count of these two groups`,python:`FUNCTION count the ways to climb the remaining stairs
    If there are zero or one stairs left:
        Return one way to finish

    Count the routes whose first move climbs one stair
    Count the routes whose first move climbs two stairs
    Return the combined count of these two groups`},intuition:"Every route starts with a one-stair move or a two-stair move. The two groups have no routes in common.",approach:"Use a count for each remaining distance. At zero there is one finished route. At one there is one possible move. For larger distances, add the counts after each first move.",hints:["Why does arriving with zero stairs left contribute one to the route count?"],explanation:"The return value is the count of routes from the current distance. Adding both children counts every route once, since its first move determines which branch produced it.",walkthrough:`Count 3. Explore the one-stair move to 2.
    Count 2. Explore the one-stair move to 1.
        Count 1 returns 1.
    Explore the two-stair move to 0.
        Count 0 returns 1.
    Count 2 returns 1 + 1 = 2.
Explore the two-stair move from 3 to 1.
    Count 1 returns 1.
Count 3 returns 2 + 1 = 3.`,pythonWalkthrough:`Count 3. Explore the one-stair move to 2.
    Count 2. Explore the one-stair move to 1.
        Count 1 returns 1.
    Explore the two-stair move to 0.
        Count 0 returns 1.
    Count 2 returns 1 + 1 = 2.
Explore the two-stair move from 3 to 1.
    Count 1 returns 1.
Count 3 returns 2 + 1 = 3.`,timeComplexity:"O(2ᴺ) upper bound",spaceComplexity:"O(N + 1) stack",variables:{N:"N is the number of stairs to climb."},timeComplexityBreakdown:{variables:"N is the number of stairs to climb.",phases:[{label:"Explore up to two children per call",cost:"O(2ᴺ) upper bound"}],simplifications:["O(2ᴺ) upper bound"],note:"The longest chain takes one stair at a time. Repeated calls with the same remaining distance repeat the same work."},example:`n = 3  →  3
n = 0  →  1`}],n={descriptionMarkdown:t,solutions:e};export{n as default,t as descriptionMarkdown,e as solutions};
