const t=`Start with no saved entry for two stairs. Compute and store it the first time so the second call can read it.

**Examples**

\`\`\`text
stairs = 4
target = 2
Output = 5
\`\`\`

\`\`\`text
stairs = 3
target = 1
Output = 3
\`\`\`

\`\`\`text
stairs = 0
target = 2
Output = 1
\`\`\``,e=[{title:"Save one missing count",intuition:"Writing one selected answer into the cache turns the second visit to that distance into a lookup. Other distances still follow the original recursion.",approach:"Look up the selected state before exploring; save its total after both legal branches finish.",hints:["At what moment is the selected distance’s full answer known?"],code:`function solve(stairs, target) {
    const saved = {};
    function count(left) {
        if (Object.hasOwn(saved, left)) {
            return saved[left];
        }
        if (left === 0) {
            return 1;
        }
        let total = count(left - 1);
        if (left >= 2) {
            total += count(left - 2);
        }
        if (left === target) {
            saved[left] = total;
        }
        return total;
    }
    return count(stairs);
}`,pythonCode:`def solve(stairs, target):
    saved = {}
    def count(left):
        if left in saved:
            return saved[left]
        if left == 0:
            return 1
        total = count(left - 1)
        if left >= 2:
            total += count(left - 2)
        if left == target:
            saved[left] = total
        return total
    return count(stairs)`,englishPseudocode:{javascript:`FUNCTION save one missing count
    Start with an empty cache
    FUNCTION count routes from a distance
        Return a saved answer if present
        If at the top, count one route
        Add completions for the single step and any double step that fits
        If this is the selected distance, store its total
        Return the total
    Count from the full distance`,python:`FUNCTION save one missing count
    Start with an empty cache
    FUNCTION count routes from a distance
        Return a saved answer if present
        If at the top, count one route
        Add completions for the single step and any double step that fits
        If this is the selected distance, store its total
        Return the total
    Count from the full distance`},walkthrough:`From 4 follow 3, then 2. The cache is empty.
At 2, taking one then one reaches 0; taking two reaches 0. Save the two completions at 2.
At 3, the extra branch to 1 has one route, so return 3.
At 4, the remaining branch asks for distance 2 and reads the saved 2.
Return 3 + 2 = 5.`,pythonWalkthrough:`From 4 follow 3, then 2. The cache is empty.
At 2, taking one then one reaches 0; taking two reaches 0. Save the two completions at 2.
At 3, the extra branch to 1 has one route, so return 3.
At 4, the remaining branch asks for distance 2 and reads the saved 2.
Return 3 + 2 = 5.`,explanation:"The next visit to that selected distance can return the number the earlier call already proved.",timeComplexity:"O(2^N)",spaceComplexity:"O(N)",variables:{N:"Number of stairs. Only one distance is cached."},example:`stairs = 4
target = 2
Output = 5`}],n=[{args:[4,2],want:5},{args:[3,1],want:3},{args:[0,2],want:1}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
