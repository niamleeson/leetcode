const e="Badge numbers appear in arrival order. Return the earliest badge number used exactly once during the entire event, or null if none qualifies.\n\n**Examples**\n\n```text\nbadges = [4, 2, 4, 3]\nOutput = 2\n```\n\n```text\nbadges = [1, 2, 2, 1]\nOutput = null\n```\n\n```text\nbadges = []\nOutput = null\n```",n=[{title:"First single-use badge",intuition:"An apparent singleton may return later. Arrival order still decides which final singleton wins.",approach:"Collect final frequencies and then evaluate badges in arrival order.",hints:["Which fact about a badge cannot be known at its first arrival?"],code:`function solve(badges) {
    const counts = new Map();
    for (const badge of badges) {
        counts.set(badge, (counts.get(badge) ?? 0) + 1);
    }
    for (const badge of badges) {
        if (counts.get(badge) === 1) return badge;
    }
    return null;
}`,pythonCode:`def solve(badges):
    counts = {}
    for badge in badges:
        counts[badge] = counts.get(badge,0)+1
    for badge in badges:
        if counts[badge] == 1:
            return badge
    return None`,englishPseudocode:{javascript:`FUNCTION identify the earliest single-use badge
    Count every badge’s total appearances for the day
    Read the arrivals again in their original order:
        Return the first badge whose final count is exactly one
    Return no badge if there is no such arrival`,python:`FUNCTION identify the earliest single-use badge
    Count every badge’s total appearances for the day
    Read the arrivals again in their original order:
        Return the first badge whose final count is exactly one
    Return no badge if there is no such arrival`},walkthrough:`1. Badges [4,2,4,3] finish with counts 4→2, 2→1, and 3→1.
2. Read in arrival order. Skip 4 because it came back later.
3. Badge 2 qualifies before 3. Return 2.`,pythonWalkthrough:`1. Badges [4,2,4,3] finish with counts 4→2, 2→1, and 3→1.
2. Read in arrival order. Skip 4 because it came back later.
3. Badge 2 qualifies before 3. Return 2.`,explanation:"This changes the repeat-detection rule: a first repeated arrival can be reported immediately, but proving a badge remained unique requires seeing the rest of the event.",timeComplexity:"O(N)",spaceComplexity:"O(D)",variables:{N:"Number of badge arrivals.",D:"Number of distinct badge numbers."},example:`badges = [4, 2, 4, 3]
Output = 2`}],a=[{args:[[4,2,4,3]],want:2},{args:[[1,2,2,1]],want:null},{args:[[]],want:null}],t={descriptionMarkdown:e,solutions:n,cases:a};export{a as cases,t as default,e as descriptionMarkdown,n as solutions};
