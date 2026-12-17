const e=`Write solve(pattern, exact, withOne, letter). You are matching pattern as a subsequence of a stream of lowercase letters. Before the new letter arrives, exact is the longest prefix already matched exactly. withOne is the longest prefix matched with at most one changed letter. Given 0 ≤ exact ≤ withOne < pattern.length, return the two updated lengths after consuming this one stream letter. The stream letter can also be skipped.

**Examples**

\`\`\`text
pattern = "abc"
exact = 0
withOne = 0
letter = "a"
Output = [1, 1]
\`\`\`

The single arriving a covers at most one position, even with a replacement available.

\`\`\`text
pattern = "abc"
exact = 0
withOne = 2
letter = "c"
Output = [0, 3]
\`\`\`

The one-change path needs c and therefore reaches the end. The exact path still needs a.`,t={question:"Which previous state still has permission to use its first replacement? Why must both updates read the old exact length?",answer:"An exact match of length exact can use a change on the incoming letter to reach exact + 1. Reading an already-updated exact could count the same stream letter twice."},n=[{title:"Update two matched prefix lengths",intuition:"Think of two readers at different positions in the same pattern. One follows exact matches. The other tracks the best progress possible with a change available or already used.",approach:"Extend the exact path on equality. For the other path, compare using the incoming letter as an exact next letter from withOne against consuming it as a replacement from the old exact.",hints:["Which pattern index is the exact path waiting for?","Write the old exact length down before computing either new length."],explanation:"The one-change path may skip this letter, match it to its next required letter, or spend a first change from the exact path. A shorter prefix extended by one cannot beat the best longer prefix already kept. Only two counters and one text letter are involved.",code:`function solve(pattern, exact, withOne, letter) {
    const nextExact = exact + (pattern[exact] === letter ? 1 : 0);
    const extendMatch = withOne + (pattern[withOne] === letter ? 1 : 0);
    const useChange = exact + 1;
    return [nextExact, Math.max(extendMatch, useChange)];
}`,pythonCode:`def solve(pattern, exact, withOne, letter):
    next_exact = exact + int(pattern[exact] == letter)
    extend_match = withOne + int(pattern[withOne] == letter)
    use_change = exact + 1
    return [next_exact, max(extend_match, use_change)]`,englishPseudocode:{javascript:`FUNCTION update both readers for a single letter
    Extend the old exact length if its next character matches
    Extend the old one-change length if its next character matches
    Also consider old exact length plus one by spending the change here
    RETURN the new exact length and the larger one-change candidate`,python:`FUNCTION update both readers for a single letter
    Extend the old exact length if its next character matches
    Extend the old one-change length if its next character matches
    Also consider old exact length plus one by spending the change here
    RETURN the new exact length and the larger one-change candidate`},walkthrough:"For pattern abc and the pair [0, 0], a matches the first required letter on both paths. nextExact and extendMatch become 1. useChange is old exact + 1 = 1. Return [1, 1].",pythonWalkthrough:"With old lengths 0 and 0, both equality tests against a contribute 1. use_change also equals 1. The max is 1, so the pair is [1, 1].",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`pattern = "abc"
exact = 0
withOne = 0
letter = "a"
Output = [1, 1]`}],a=[{args:["abc",0,0,"a"],want:[1,1]},{args:["abc",0,2,"c"],want:[0,3]},{args:["abc",1,1,"z"],want:[1,2]},{args:["abc",1,2,"b"],want:[2,2]},{args:["abc",1,2,"x"],want:[1,2]}],h={descriptionMarkdown:e,designCheck:t,solutions:n,cases:a};export{a as cases,h as default,e as descriptionMarkdown,t as designCheck,n as solutions};
