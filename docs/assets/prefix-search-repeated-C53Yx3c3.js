const e='Decide whether a nonempty string consists of multiple copies of one shorter string.\n\n**Examples**\n\n```text\ns = "abab"\nOutput = true\n```\n\n```text\ns = "aba"\nOutput = false\n```',t=[{title:"Test the block width supplied by each overlap",intuition:"A repeated block leaves an overlap between the beginning and ending of the word. The prefix table lets you try every such overlap, longest first.",hints:["Can a positive last border alone rule out a partial final block?"],approach:"Build the prefix table. For each positive final border, test whether the corresponding width divides the word length. If a partial block remains, follow the table link to the next shorter border. Return false if none works.",code:`function prefixLengths(word) {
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

var repeatedSubstringPattern = function(s) {
    const table = prefixLengths(s);
    const n = s.length;
    let border = table[n - 1];
    while (border > 0) {
        const width = n - border;
        if (n % width === 0) return true;
        border = table[border - 1];
    }
    return false;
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
    def repeatedSubstringPattern(self, s):
        table = prefix_lengths(s)
        n = len(s)
        border = table[-1]
        while border > 0:
            width = n - border
            if n % width == 0:
                return True
            border = table[border - 1]
        return False`,englishPseudocode:{javascript:`FUNCTION build prefix lengths
    Begin with no reusable ending at the first letter
    For each later letter:
        Fall back through shorter endings until the new letter can extend one or the length is zero
        Count the new letter if it extends the candidate
        Save the resulting length for this position
    Return the table

FUNCTION test for a repeating substring
    Build the word’s prefix table
    Begin with the longest matching prefix and suffix
    While a positive overlap remains:
        Work out the block width that would produce that overlap
        If whole blocks fill the word, return true
        Retry with the next shorter overlap from the table
    Return false after all possible overlaps fail`,python:`FUNCTION build prefix lengths
    Begin with no reusable ending at the first letter
    For each later letter:
        Fall back through shorter endings until the new letter can extend one or the length is zero
        Count the new letter if it extends the candidate
        Save the resulting length for this position
    Return the table

FUNCTION test for a repeating substring
    Build the word’s prefix table
    Begin with the longest matching prefix and suffix
    While a positive overlap remains:
        Work out the block width that would produce that overlap
        If whole blocks fill the word, return true
        Retry with the next shorter overlap from the table
    Return false after all possible overlaps fail`},walkthrough:`For abab, begin with entry 0. The next b differs from a → 0. The next a matches → 1. The last b extends that match → 2. The table is [0, 0, 1, 2]. The last border is 2, giving width 4 − 2 = 2. Two complete ab blocks fill the word, so return true.
For ababa the table is [0, 0, 1, 2, 3]. Border 3 gives width 2 with one letter left over. The next border is table[2] = 1; width 4 also leaves one letter. The next border is table[0] = 0. No candidates remain, so return false.`,pythonWalkthrough:`For abab, begin with entry 0. The next b differs from a → 0. The next a matches → 1. The last b extends that match → 2. The table is [0, 0, 1, 2]. The last border is 2, giving width 4 − 2 = 2. Two complete ab blocks fill the word, so return true.
For ababa the table is [0, 0, 1, 2, 3]. Border 3 gives width 2 with one letter left over. The next border is table[2] = 1; width 4 also leaves one letter. The next border is table[0] = 0. No candidates remain, so return false.`,explanation:"If copies of a shorter block fill a word, shifting by one block makes the nonempty overlap agree, so the corresponding border must appear on the table chain. Conversely, a positive border means letters one block-width apart agree everywhere they overlap. If that width divides the length, each block therefore equals the first one. Each failed test moves to a strictly shorter border.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of letters in the input word"},example:`s = "abab"
Output = true`}],n=[{args:["abab"],want:!0},{args:["aba"],want:!1},{args:["abcabcabcabc"],want:!0},{args:["a"],want:!1},{args:["ababa"],want:!1}],r="repeatedSubstringPattern",a={descriptionMarkdown:e,solutions:t,cases:n,entryPoint:r};export{n as cases,a as default,e as descriptionMarkdown,r as entryPoint,t as solutions};
