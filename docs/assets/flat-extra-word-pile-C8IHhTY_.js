const e=`Given a nonempty lowercase English word last and a sorted list of such words, return the first index with a legal move, or -1 if none exists. A legal word comes after last and starts with the same or immediately following letter.

**Examples**

\`\`\`text
last = "ab"
pile = ["a", "ab", "ba"]
Output = 2
\`\`\`

\`\`\`text
last = "b"
pile = ["a", "ab"]
Output = -1
\`\`\`

\`\`\`text
last = "a"
pile = []
Output = -1
\`\`\``,t=[{title:"Find the first legal word in one pile",intuition:"A rejected proposal leaves the last word unchanged.",hints:["Inspect the pile in order. Stop at the first success."],approach:"Test each candidate against the last word using the two-part legality rule. Return its index on success.",explanation:"Earlier candidates have already failed when the first legal one is found. Reaching the end proves that the pile contains no legal move.",code:`function solve(last, pile) {
    function allowed(last, word) {
        if (word[0] === last[0]) return word > last;
        return word.charCodeAt(0) === last.charCodeAt(0) + 1;
    }
    for (let i = 0; i < pile.length; i++) {
        if (allowed(last, pile[i])) return i;
    }
    return -1;
}`,pythonCode:`def solve(last, pile):
    def allowed(last, word):
        if word[0] == last[0]:
            return word > last
        return ord(word[0]) == ord(last[0]) + 1
    for i, word in enumerate(pile):
        if allowed(last, word):
            return i
    return -1`,englishPseudocode:{javascript:`FUNCTION find the first legal word in one pile
    To test a proposal:
        For matching initials, require a later word.
        Otherwise require the next initial.
    For each position in pile order:
        If that position contains a legal proposal, return its index.
    Return no matching index.`,python:`FUNCTION find the first legal word in one pile
    To test a proposal:
        For matching initials, require a later word.
        Otherwise require the next initial.
    For each position in pile order:
        If that position contains a legal proposal, return its index.
    Return no matching index.`},walkthrough:"After ab, inspect the ordered pile [a, ab, ba]. The first two fail. The word ba starts with the next letter, so return index 2.",pythonWalkthrough:"After ab, inspect the ordered pile [a, ab, ba]. The first two fail. The word ba starts with the next letter, so return index 2.",timeComplexity:"O(N × L)",spaceComplexity:"O(1)",variables:{N:"number of words in the pile",L:"maximum word length"},example:`last = "ab"
pile = ["a", "ab", "ba"]
Output = 2`}],n=[{args:["ab",["a","ab","ba"]],want:2},{args:["b",["a","ab"]],want:-1},{args:["a",[]],want:-1}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
