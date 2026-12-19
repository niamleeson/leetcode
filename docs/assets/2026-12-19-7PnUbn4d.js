const o=1961,e="2026-12-19",t={kind:"same-approach",summary:"Both solutions test the words in order and require an exact match at a word boundary.",details:["The catalog waits until the lengths match, then joins the chosen words for one comparison.","The daily scan compares letters immediately, so it can reject a mismatch early and uses constant extra space."]},n=[{title:"Match characters and stop at a word boundary",code:`var isPrefixString = function(s, words) {
    let pos = 0;
    for (const word of words) {
        if (pos + word.length > s.length) return false;

        for (const letter of word) {
            if (s[pos] !== letter) return false;
            pos++;
        }

        if (pos === s.length) return true;
    }
    return false;
};`,pythonCode:`class Solution:
    def isPrefixString(self, s: str, words: list[str]) -> bool:
        pos = 0
        for word in words:
            if pos + len(word) > len(s):
                return False

            for letter in word:
                if s[pos] != letter:
                    return False
                pos += 1

            if pos == len(s):
                return True
        return False`,intuition:'Imagine reading ["sun", "day", "light"] aloud. You can stop after "sun" or "sunday", but you cannot stop halfway through "day" to make "sund". Keep a finger on the next letter of s. Move it one step per match and check for success after each whole word.',approach:"Start pos at zero. For each word in order, check that it fits in the remaining space. Compare each letter with s[pos] and advance pos on a match. Return false at the first mismatch. After finishing a word, return true if pos has reached the length of s. Return false if the words run out first.",hints:["Where are you allowed to stop if the first two words are “ab” and “cd”?","If you have matched pos letters, which character must the next word start with?","What should happen when the next word is longer than the unmatched part of s?"],explanation:`Before each word, the words already read spell exactly the first pos letters of s. This holds initially because both parts are empty. Each matching letter extends that agreement by one.

If a letter differs, every longer candidate keeps that same mismatch. If a word is too long, taking it would overshoot the target and additional words can only make it longer. In either case we can stop immediately.

After each complete word, equality of lengths proves that a positive number of initial words spells s. Checking every such boundary covers every legal stopping point. If none works, no valid prefix exists.`,timeComplexity:"O(min(n, m))",spaceComplexity:"O(1) auxiliary space",variables:{n:"number of letters in s",m:"total number of letters across words"},timeComplexityBreakdown:{variables:"n is the target length and m is the total length of all the words.",phases:[{label:"Check whether each visited word fits",cost:"O(1) per word"},{label:"Compare each visited letter once",cost:"O(min(n, m))"}],simplifications:["Every complete word consumes at least one letter. There can be at most one extra word that fails the length check.","The scan stops at the end of s or the end of words, whichever comes first."],note:"Only a position and the current iteration values are needed. No combined string is allocated."},example:`s = "sunday"
words = ["sun", "day", "light"]
Output = true`,notes:["A single word can be enough. Extra words after a successful match do not matter.","An equal length alone can be misleading. The words [“ab”, “dc”] reach length 4 but do not spell “abcd”."],walkthrough:`Use s = "sunday" and words = ["sun", "day", "light"].

1. pos = 0. The first word fits because 0 + 3 ≤ 6. Match s, u and n at indices 0, 1 and 2. Now pos = 3.
2. At the first boundary, 3 !== 6. Continue with "day".
3. The word fits exactly. Match d, a and y at indices 3, 4 and 5. Now pos = 6.
4. After the word, pos === s.length. Return true before reading "light".

Try s = "sund" instead. After "sun", only one letter remains. The guard rejects "day" because 3 + 3 > 4.`,pythonWalkthrough:`Use s = "sunday" and words = ["sun", "day", "light"].

1. pos starts at 0. The word "sun" fits in 6 letters. The inner loop matches s[0], s[1] and s[2], advancing pos to 3.
2. At the first boundary, pos is less than len(s). Continue to "day".
3. The next three characters match d, a and y. The inner loop ends with pos = 6.
4. Now pos == len(s). Return True without visiting "light".

For s = "sund", pos + len("day") would be 6, greater than 4. Return False before comparing that word.`,englishPseudocode:{javascript:`FUNCTION check whether initial words spell the target
    Start the next unmatched position at zero
    For each word in the given order
        If the whole word cannot fit in the remaining target, return false
        For each letter of the word
            If it differs from the next target letter, return false
            Move the position forward by one
        If the position has reached the target length, return true
    Return false`,python:`CLASS Solution
    FUNCTION check whether initial words spell the target
        Start the next unmatched position at zero
        For each word in the given order
            If the whole word cannot fit in the remaining target, return false
            For each letter of the word
                If it differs from the next target letter, return false
                Move the position forward by one
            If the position has reached the target length, return true
        Return false`}}],r={id:1961,date:e,comparison:t,solutions:n};export{t as comparison,e as date,r as default,o as id,n as solutions};
