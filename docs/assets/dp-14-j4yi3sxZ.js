const t=`Repeat the four-stair calculation with the answer for two stairs already stored. Return it whenever that distance comes up.

**Examples**

\`\`\`text
stairs = 4
saved_distance = 2
saved_count = 2
Output = 5
\`\`\`

\`\`\`text
stairs = 3
saved_distance = 1
saved_count = 1
Output = 3
\`\`\`

\`\`\`text
stairs = 2
saved_distance = 2
saved_count = 2
Output = 2
\`\`\``,e=[{title:"Read one saved count",intuition:"The supplied count must be correct for its saved distance. Every earlier route reaching that distance has the same choices left to finish.",approach:"Check the supplied answer before expanding the ordinary stair branches.",hints:["What can a call return immediately when its distance matches the saved one?"],code:`function solve(stairs, savedDistance, savedCount) {
    function count(left) {
        if (left === savedDistance) {
            return savedCount;
        }
        if (left === 0) {
            return 1;
        }
        let total = count(left - 1);
        if (left >= 2) {
            total += count(left - 2);
        }
        return total;
    }
    return count(stairs);
}`,pythonCode:`def solve(stairs, saved_distance, saved_count):
    def count(left):
        if left == saved_distance:
            return saved_count
        if left == 0:
            return 1
        total = count(left - 1)
        if left >= 2:
            total += count(left - 2)
        return total
    return count(stairs)`,englishPseudocode:{javascript:`FUNCTION read one saved count
    FUNCTION count routes from here
        If this distance has the supplied answer, return it
        If at the top, count one completed route
        Explore a single step and any double step that fits
        Return the sum of the branch counts
    Start at the full distance`,python:`FUNCTION read one saved count
    FUNCTION count routes from here
        If this distance has the supplied answer, return it
        If at the top, count one completed route
        Explore a single step and any double step that fits
        Return the sum of the branch counts
    Start at the full distance`},walkthrough:`Start at 4 with the correct saved count 2 for distance 2.
For distance 3, read 2 at distance 2. Its other branch goes to 1, then 0, returning 1.
The distance-3 answer is 2 + 1 = 3.
From 4 the double-step branch reads the saved 2 again.
Return 3 + 2 = 5.`,pythonWalkthrough:`Start at 4 with the correct saved count 2 for distance 2.
For distance 3, read 2 at distance 2. Its other branch goes to 1, then 0, returning 1.
The distance-3 answer is 2 + 1 = 3.
From 4 the double-step branch reads the saved 2 again.
Return 3 + 2 = 5.`,explanation:"A cache hit represents the entire subtree of continuations that would have been counted again.",timeComplexity:"O(2^N)",spaceComplexity:"O(N)",variables:{N:"Number of stairs. Saving just one distance gives this worst-case upper bound."},example:`stairs = 4
saved_distance = 2
saved_count = 2
Output = 5`}],n=[{args:[4,2,2],want:5},{args:[3,1,1],want:3},{args:[2,2,2],want:2}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
