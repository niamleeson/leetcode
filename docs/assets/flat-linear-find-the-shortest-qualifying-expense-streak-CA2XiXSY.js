const t=`All costs are positive and goal is positive. Return the shortest length of a consecutive streak costing at least goal, or zero if there is none.

**Examples**

\`\`\`text
costs = [2, 1, 4]
goal = 5
Output = 2
\`\`\`

\`\`\`text
costs = [1, 1]
goal = 3
Output = 0
\`\`\``,e=[{title:"Find the shortest qualifying expense streak",intuition:"After an extension makes a streak expensive enough, its longest beginnings can be removed while testing for a shorter one.",approach:"Extend the right edge and add the next cost. While the total meets the goal. Return the shortest recorded length or zero.",hints:["Should you test the qualifying length before or after removing its leftmost cost?"],code:`function solve(costs, goal) {
    let left = 0;
    let total = 0;
    let best = costs.length + 1;
    for (let right = 0; right < costs.length; right++) {
        total += costs[right];
        while (total >= goal) {
            best = Math.min(best, right - left + 1);
            total -= costs[left];
            left += 1;
        }
    }
    if (best > costs.length) {
        return 0;
    }
    return best;
}`,pythonCode:`def solve(costs, goal):
    left, total, best = 0, 0, len(costs) + 1
    for right in range(len(costs)):
        total += costs[right]
        while total >= goal:
            best = min(best, right - left + 1)
            total -= costs[left]
            left += 1
    if best > len(costs):
        return 0
    return best`,englishPseudocode:{javascript:`FUNCTION find the shortest qualifying expense streak
    Extend the right edge and add the next cost
    While the total meets the goal:
        Record the length if it is shorter
        Remove the leftmost cost and advance the start
    Return the shortest recorded length or zero`,python:`FUNCTION find the shortest qualifying expense streak
    Extend the right edge and add the next cost
    While the total meets the goal:
        Record the length if it is shorter
        Remove the leftmost cost and advance the start
    Return the shortest recorded length or zero`},walkthrough:`1. For [2,1,4] and goal 5, totals 2 and 3 fall short.
2. Adding 4 gives 7. Record length 3, remove 2, then record length 2 for [1,4].
3. Remove 1. The total falls to 4. Return 2.`,pythonWalkthrough:`1. For [2,1,4] and goal 5, totals 2 and 3 fall short.
2. Adding 4 gives 7. Record length 3, remove 2, then record length 2 for [1,4].
3. Remove 1. The total falls to 4. Return 2.`,explanation:"Positive costs ensure that removing a left entry cannot raise a sum and extending a right edge cannot lower it.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of costs"},example:`costs = [2, 1, 4]
goal = 5
Output = 2`}],n=[{args:[[2,1,4],5],want:2},{args:[[1,1],3],want:0},{args:[[],2],want:0}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
