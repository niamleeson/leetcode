const t=`Given a list of earlier prefix sums, the current prefix sum, and a target, return how many earlier boundaries start a range of exactly that sum ending here.

**Examples**

\`\`\`text
earlier = [0, 2, 2]
current = 5
target = 3
Output = 2
\`\`\`

\`\`\`text
earlier = [0, 1]
current = 5
target = 2
Output = 0
\`\`\``,e=[{title:"Count matching earlier totals",intuition:"Every earlier occurrence of the required total identifies a different starting boundary.",approach:"Find the earlier total that would leave the target difference. Return the number of matching boundaries.",hints:["Repeated totals belong to different boundaries."],code:`function solve(earlier, current, target) {
    const needed = current - target;
    let count = 0;
    for (const total of earlier) {
        if (total === needed) {
            count += 1;
        }
    }
    return count;
}`,pythonCode:`def solve(earlier, current, target):
    needed = current - target
    count = 0
    for total in earlier:
        if total == needed:
            count += 1
    return count`,englishPseudocode:{javascript:`FUNCTION count matching earlier totals
    Find the earlier total that would leave the target difference
    For each earlier boundary:
        Count it if its total equals the required total
    Return the number of matching boundaries`,python:`FUNCTION count matching earlier totals
    Find the earlier total that would leave the target difference
    For each earlier boundary:
        Count it if its total equals the required total
    Return the number of matching boundaries`},walkthrough:`At current total 5 a target of 3 needs earlier total 2.
In [0, 2, 2], the first total misses and the next two both match.
Return 2 starting boundaries.`,pythonWalkthrough:`At current total 5 a target of 3 needs earlier total 2.
In [0, 2, 2], the first total misses and the next two both match.
Return 2 starting boundaries.`,explanation:"The range after each matching boundary has sum current minus earlier. A frequency map can answer the same count along a full scan.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of earlier prefix totals."},example:`earlier = [0, 2, 2]
current = 5
target = 3
Output = 2`}],n=[{args:[[0,2,2],5,3],want:2},{args:[[0,1],5,2],want:0}],r={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,r as default,t as descriptionMarkdown,e as solutions};
