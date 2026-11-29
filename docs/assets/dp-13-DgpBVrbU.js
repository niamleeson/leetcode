const t=`Draw the calls for four stairs. Mark the two branches that both ask how many routes finish from two stairs away.

**Examples**

\`\`\`text
stairs = 4
target = 2
Output = 2
\`\`\`

\`\`\`text
stairs = 4
target = 4
Output = 1
\`\`\`

\`\`\`text
stairs = 3
target = 5
Output = 0
\`\`\``,n=[{title:"Spot the repeated call",intuition:"Each path to the target distance is one visit in ordinary recursive counting. Once a branch passes that distance, it can never come back up to it.",approach:"Count a visit at the selected distance and prune branches that already went past it.",hints:["Can a descending branch reach a larger distance again?"],code:`function solve(stairs, target) {
    function visits(left) {
        if (left === target) {
            return 1;
        }
        if (left < target) {
            return 0;
        }
        let count = visits(left - 1);
        if (left >= 2) {
            count += visits(left - 2);
        }
        return count;
    }
    return visits(stairs);
}`,pythonCode:`def solve(stairs, target):
    def visits(left):
        if left == target:
            return 1
        if left < target:
            return 0
        count = visits(left - 1)
        if left >= 2:
            count += visits(left - 2)
        return count
    return visits(stairs)`,englishPseudocode:{javascript:`FUNCTION spot the repeated call
    FUNCTION count visits from a remaining distance
        If this distance is the target, count this visit once
        If already below the target, count zero
        Count visits after a single step
        If a double step fits, add visits after that move
        Return the total
    Return the visits from the original distance`,python:`FUNCTION spot the repeated call
    FUNCTION count visits from a remaining distance
        If this distance is the target, count this visit once
        If already below the target, count zero
        Count visits after a single step
        If a double step fits, add visits after that move
        Return the total
    Return the visits from the original distance`},walkthrough:`At 4, explore the one-step branch to 3.
At 3, the branch to 2 counts one visit. The branch to 1 has passed 2 and counts zero.
Back at 4, its double step lands directly at 2 and counts one visit.
Return 1 + 1 = 2 visits.`,pythonWalkthrough:`At 4, explore the one-step branch to 3.
At 3, the branch to 2 counts one visit. The branch to 1 has passed 2 and counts zero.
Back at 4, its double step lands directly at 2 and counts one visit.
Return 1 + 1 = 2 visits.`,explanation:"Two different prefixes may reach the same unfinished staircase. Each prefix creates its own call in plain DFS.",timeComplexity:"O(2^N)",spaceComplexity:"O(N)",variables:{N:"Starting distance in stairs."},example:`stairs = 4
target = 2
Output = 2`}],e=[{args:[4,2],want:2},{args:[4,4],want:1},{args:[3,5],want:0}],a={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,a as default,t as descriptionMarkdown,n as solutions};
