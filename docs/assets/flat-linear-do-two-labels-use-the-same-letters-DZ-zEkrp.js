const e=`Return whether two lowercase ASCII labels use exactly the same letter counts, in any order.

**Examples**

\`\`\`text
left = "aba"
right = "baa"
Output = true
\`\`\`

\`\`\`text
left = "aab"
right = "abb"
Output = false
\`\`\``,t=[{args:["aba","baa"],want:!0},{args:["aab","abb"],want:!1}],n=[{title:"Do two labels use the same letters",intuition:"Each letter can be paired against one unused copy from the other label.",approach:"If the lengths differ, report failure. Count every letter in the first label. For each letter in the second. Report success after all letters pair.",hints:["May two labels of different lengths use exactly the same counts?"],code:`function solve(left, right) {
    if ((left.length !== right.length)) {
        return false;
    }
    let counts = new Map();
    for (const letter of left) {
        counts.set(letter, ((counts.get(letter) ?? 0) + 1));
    }
    for (const letter of right) {
        if (((counts.get(letter) ?? 0) === 0)) {
            return false;
        }
        counts.set(letter, ((counts.get(letter) ?? 0) - 1));
    }
    return true;
}`,pythonCode:`def solve(left, right):
    if len(left) != len(right):
        return False
    counts = {}
    for letter in left:
        counts[letter] = counts.get(letter, 0) + 1
    for letter in right:
        if counts.get(letter, 0) == 0:
            return False
        counts[letter] = counts.get(letter, 0) - 1
    return True`,englishPseudocode:{javascript:`FUNCTION do two labels use the same letters
    If the lengths differ, report failure
    Count every letter in the first label
    For each letter in the second:
        If no unused copy is available, report failure
        Use up one copy
    Report success after all letters pair`,python:`FUNCTION do two labels use the same letters
    If the lengths differ, report failure
    Count every letter in the first label
    For each letter in the second:
        If no unused copy is available, report failure
        Use up one copy
    Report success after all letters pair`},walkthrough:`1. Compare aba with baa. Counting aba leaves two a and one b.
2. Use one b, then one a, then the last a. Every letter pairs.
3. Return true.`,pythonWalkthrough:`1. Compare aba with baa. Counting aba leaves two a and one b.
2. Use one b, then one a, then the last a. Every letter pairs.
3. Return true.`,explanation:"Equal lengths and a successful match for every occurrence guarantee that no unused letter remains.",timeComplexity:"O(N + M)",spaceComplexity:"O(1)",variables:{N:"length of the first label",M:"length of the second label; at most 26 counters are needed"},example:`left = "aba"
right = "baa"
Output = true`}],a={descriptionMarkdown:e,cases:t,solutions:n};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
