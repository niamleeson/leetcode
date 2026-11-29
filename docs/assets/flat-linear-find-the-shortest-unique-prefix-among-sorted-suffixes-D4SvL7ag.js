const e=`Given a nonempty word, its suffix starts in alphabetical order, and the common-prefix lengths of neighboring suffixes, return the shortest length of any substring occurring only once. Overlapping occurrences count.

**Examples**

\`\`\`text
word = "ababa"
starts = [4, 2, 0, 3, 1]
overlaps = [1, 3, 0, 2]
Output = 3
\`\`\`

\`\`\`text
word = "aaaa"
starts = [3, 2, 1, 0]
overlaps = [1, 2, 3]
Output = 4
\`\`\``,t=[{args:["ababa",[4,2,0,3,1],[1,3,0,2]],want:3},{args:["aaaa",[3,2,1,0],[1,2,3]],want:4}],n=[{title:"Find the shortest unique prefix among sorted suffixes",intuition:"All suffixes starting with the same prefix are consecutive. A prefix becomes unique once it exceeds the overlap on both sides.",approach:"Start with the whole word as the best known unique length. For every suffix in sorted order. Return the best length.",hints:["Why would exceeding only the shorter neighboring overlap still leave a duplicate?"],code:`function solve(word, starts, overlaps) {
    let best = word.length;
    for (let i = 0; i < starts.length; i++) {
        let before = ((i > 0) ? overlaps[(i - 1)] : 0);
        let after = ((i < overlaps.length) ? overlaps[i] : 0);
        let needed = (Math.max(before, after) + 1);
        if ((needed <= (word.length - starts[i]))) {
            best = Math.min(best, needed);
        }
    }
    return best;
}`,pythonCode:`def solve(word, starts, overlaps):
    best = len(word)
    for i in range(len(starts)):
        before = overlaps[i - 1] if i > 0 else 0
        after = overlaps[i] if i < len(overlaps) else 0
        needed = max(before, after) + 1
        if needed <= len(word) - starts[i]:
            best = min(best, needed)
    return best`,englishPseudocode:{javascript:`FUNCTION find the shortest unique prefix among sorted suffixes
    Start with the whole word as the best known unique length
    For every suffix in sorted order:
        Read the overlap with each existing neighbor, using zero for a missing neighbor
        Require one more letter than the larger overlap
        If this suffix is long enough, use that length to improve the best answer
    Return the best length`,python:`FUNCTION find the shortest unique prefix among sorted suffixes
    Start with the whole word as the best known unique length
    For every suffix in sorted order:
        Read the overlap with each existing neighbor, using zero for a missing neighbor
        Require one more letter than the larger overlap
        If this suffix is long enough, use that length to improve the best answer
    Return the best length`},walkthrough:`1. In ababa the sorted suffixes are a, aba, ababa, ba, baba. Neighbor overlap lengths are [1,3,0,2].
2. The suffix a would need 2 letters and aba would need 4. Both are too short.
3. The suffix ababa can supply 4. The suffix ba cannot supply 3. The last suffix baba can supply 3.
4. Return 3; bab occurs only once.`,pythonWalkthrough:`1. In ababa the sorted suffixes are a, aba, ababa, ba, baba. Neighbor overlap lengths are [1,3,0,2].
2. The suffix a would need 2 letters and aba would need 4. Both are too short.
3. The suffix ababa can supply 4. The suffix ba cannot supply 3. The last suffix baba can supply 3.
4. Return 3; bab occurs only once.`,explanation:"Each occurrence starts at a suffix. A prefix shared with any other suffix is shared with at least one immediate neighbor in sorted order.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of suffixes; input ordering and overlaps are supplied"},example:`word = "ababa"
starts = [4, 2, 0, 3, 1]
overlaps = [1, 3, 0, 2]
Output = 3`}],a={descriptionMarkdown:e,cases:t,solutions:n};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
