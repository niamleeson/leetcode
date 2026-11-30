const e=`Find the first starting position of needle in haystack or return −1. Both inputs are nonempty lowercase strings.

**Examples**

\`\`\`text
haystack = "aaab"
needle = "aab"
Output = 1
\`\`\`

\`\`\`text
haystack = "leetcode"
needle = "leeto"
Output = -1
\`\`\``,t=[{title:"Build and search with a prefix table",intuition:"You have built a prefix table and used a supplied table during a search. This application connects the two: build the table for the needle, then scan the haystack.",hints:["After a match ending at index 3 with three matched letters, at which index did it begin?"],approach:"Build the needle’s table. Match each text letter, falling back without skipping that letter. As soon as the whole needle matches, return its starting position.",code:`function prefixLengths(word) {
    const table = Array(word.length).fill(0);
    let matched = 0;
    for (let i = 1; i < word.length; i++) {
        while (matched > 0 && word[i] !== word[matched]) {
            matched = table[matched - 1];
        }
        if (word[i] === word[matched]) matched += 1;
        table[i] = matched;
    }
    return table;
}

var strStr = function(haystack, needle) {
    const table = prefixLengths(needle);
    let matched = 0;
    for (let i = 0; i < haystack.length; i++) {
        while (matched > 0 && haystack[i] !== needle[matched]) {
            matched = table[matched - 1];
        }
        if (haystack[i] === needle[matched]) matched += 1;
        if (matched === needle.length) return i - matched + 1;
    }
    return -1;
};`,pythonCode:`def prefix_lengths(word):
    table = [0] * len(word)
    matched = 0
    for i in range(1, len(word)):
        while matched > 0 and word[i] != word[matched]:
            matched = table[matched - 1]
        if word[i] == word[matched]:
            matched += 1
        table[i] = matched
    return table

class Solution:
    def strStr(self, haystack, needle):
        table = prefix_lengths(needle)
        matched = 0
        for i, letter in enumerate(haystack):
            while matched > 0 and letter != needle[matched]:
                matched = table[matched - 1]
            if letter == needle[matched]:
                matched += 1
            if matched == len(needle):
                return i - matched + 1
        return -1`,englishPseudocode:{javascript:`FUNCTION build prefix lengths
    Begin with no reusable ending at the first letter
    For each later letter:
        Fall back through shorter endings until the new letter can extend one or the length is zero
        Count the new letter if it extends the candidate
        Save the resulting length for this position
    Return the table

FUNCTION find the first occurrence
    Build the prefix table for the needle
    Match text letters in order, starting with no matched prefix
        Retry the current letter against shorter candidates after a mismatch
        Extend the surviving candidate if the letter agrees
        If the whole needle just matched, return where it started
    Return minus one if the text ends without a match`,python:`FUNCTION build prefix lengths
    Begin with no reusable ending at the first letter
    For each later letter:
        Fall back through shorter endings until the new letter can extend one or the length is zero
        Count the new letter if it extends the candidate
        Save the resulting length for this position
    Return the table

FUNCTION find the first occurrence
    Build the prefix table for the needle
    Match text letters in order, starting with no matched prefix
        Retry the current letter against shorter candidates after a mismatch
        Extend the surviving candidate if the letter agrees
        If the whole needle just matched, return where it started
    Return minus one if the text ends without a match`},walkthrough:`Needle aab: the first a has border 0. The second a extends the border to 1. At b, fall from length 1 to 0, and b still differs from a; store 0. Table [0, 1, 0].
Haystack aaab: index 0 a → matched 1. Index 1 a → 2. Index 2 a disagrees with b: fall back to length 1, retry a, reach 2 again. Index 3 b → 3. Three letters ending at 3 began at 1. Return 1.`,pythonWalkthrough:`Needle aab: the first a has border 0. The second a extends the border to 1. At b, fall from length 1 to 0, and b still differs from a; store 0. Table [0, 1, 0].
Haystack aaab: index 0 a → matched 1. Index 1 a → 2. Index 2 a disagrees with b: fall back to length 1, retry a, reach 2 again. Index 3 b → 3. Three letters ending at 3 began at 1. Return 1.`,explanation:"The table retains the longest prefix that is also a suffix of the portion matched so far. Each successful extension can pay for a later fallback, so the two scans together take linear time.",timeComplexity:"O(N + M)",spaceComplexity:"O(M)",variables:{N:"haystack length",M:"needle length"},example:`haystack = "aaab"
needle = "aab"
Output = 1`}],n=[{args:["aaab","aab"],want:1},{args:["leetcode","leeto"],want:-1},{args:["sadbutsad","sad"],want:0},{args:["a","aa"],want:-1}],a="strStr",r={descriptionMarkdown:e,solutions:t,cases:n,entryPoint:a};export{n as cases,r as default,e as descriptionMarkdown,a as entryPoint,t as solutions};
