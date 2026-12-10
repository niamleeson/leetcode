const n=2301,t="2026-12-09",e={kind:"same-approach",summary:"Both solutions try every possible alignment and check whether each unequal character pair has a direct rule.",details:["The catalog groups replacement characters by their original character. The daily solutions store each ordered pair as one key. JavaScript joins the two single characters into a string and Python uses a tuple.","Both daily solutions read the text by index. This lets them move to the next start as soon as a character check fails, without copying a window."]},a=[{title:"Check each window with a set of allowed replacements",code:`var matchReplacement = function(s, sub, mappings) {
    const allowed = new Set();
    for (const [from, to] of mappings) {
        allowed.add(from + to);
    }

    for (let start = 0; start <= s.length - sub.length; start++) {
        let matches = true;
        for (let offset = 0; offset < sub.length; offset++) {
            const from = sub[offset];
            const to = s[start + offset];
            if (from !== to && !allowed.has(from + to)) {
                matches = false;
                break;
            }
        }
        if (matches) return true;
    }

    return false;
};`,pythonCode:`class Solution:
    def matchReplacement(self, s: str, sub: str, mappings: list[list[str]]) -> bool:
        allowed = {(old, new) for old, new in mappings}

        for start in range(len(s) - len(sub) + 1):
            matches = True
            for offset, old in enumerate(sub):
                new = s[start + offset]
                if old != new and (old, new) not in allowed:
                    matches = False
                    break
            if matches:
                return True

        return False`,intuition:"Line the pattern up under a window of text. Each text character tells you exactly what the corresponding pattern character must become. For example, two copies of a can match a4 if the first stays a and the second uses a → 4.",approach:"Store each mapping as an ordered pair from the original pattern character to its replacement. Try every start where the whole pattern fits. At each offset, accept an exact match or look up the pair from the pattern character to the text character. A missing pair rules out this start. Return true as soon as every offset of a window passes.",hints:["Once you choose a start in the text, which character does each position in the pattern have to match?","An exact match uses zero replacements. When the characters differ, in which direction should you look up the rule?","Try text “c” and pattern “a” with rules a → b and b → c. How many changes would the only pattern position need?"],englishPseudocode:{javascript:`FUNCTION check whether the pattern can match part of the text
    Store each rule in a set as the original character followed by the replacement

    Try every starting position where the whole pattern fits
        Assume this start matches
        For each position in the pattern
            Read the original pattern character and the text character lined up with it
            If they differ and the ordered pair is missing from the allowed replacements
                Mark this start as a mismatch and stop checking it
        If this start still matches, return true

    Return false after every start has failed`,python:`CLASS Solution
    FUNCTION check whether the pattern can match part of the text
        Store each rule as an ordered pair in a set of allowed replacements

        Try every starting position where the whole pattern fits
            Assume this start matches
            For each position in the pattern
                Read the original pattern character and the text character lined up with it
                If they differ and the ordered pair is missing from the allowed replacements
                    Mark this start as a mismatch and stop checking it
            If this start still matches, return true

        Return false after every start has failed`},explanation:`For a fixed start, each pattern occurrence has one target character. It can stay as it is or use a single rule pointing directly to that target. For example, a → 4 lets a pattern a match a text 4. Matching a pattern 4 to a text a would require a separate 4 → a rule. Following a second rule at the same position would use two replacements.

Choices at distinct positions are independent, and a rule can be reused at other positions. If every position passes its check, those choices produce the whole window. If any check fails, changing another position cannot repair this one. Trying all starts covers every substring of the required length.`,timeComplexity:"O(R + (N − M + 1) × M)",spaceComplexity:"O(U + 1) auxiliary space",variables:{N:"length of the text s",M:"length of the pattern sub",R:"number of mapping entries supplied",U:"number of distinct ordered pairs in those entries"},timeComplexityBreakdown:{variables:"N counts the text characters, M counts the pattern characters, R counts the input rules, and U counts the distinct rules.",phases:[{label:"Insert R rules into a hash set",cost:"O(R) expected"},{label:"Compare up to M positions at each of N − M + 1 possible starts",cost:"O((N − M + 1) × M) expected in the worst-case scan"}],simplifications:["Building the set and scanning the windows takes O(R + (N − M + 1) × M) time with expected constant-time hash lookups."],note:"Each key contains exactly two characters. The set keeps U distinct keys. Indexing the existing strings takes constant extra space per window."},example:`s = "aa4a7", sub = "aaat"
mappings = [["a", "4"], ["t", "7"]]
Output = true`,walkthrough:`Use text "aa4a7", pattern "aaat", and rules a → 4 and t → 7. A four-character pattern fits at starts 0 and 1.

1. At start 0 the text window is "aa4a". The first two a characters match exactly. The third pattern a can become 4. At the last position, matching t to a would require t → a. That pair is missing, so move the start one place right.
2. At start 1 the text window is "a4a7". At offset 0, keep the first a. At offset 1, use a → 4 for the second a. At offset 2, keep the third a. Only the middle a needs a replacement.
3. At offset 3, use t → 7. All four positions now match the window, so return true.

For a failed chain, use text "c", pattern "a", and rules a → b and b → c. The only window asks for a → c. That pair is missing and this occurrence gets just one replacement, so return false.`,pythonWalkthrough:`Use text "aa4a7", pattern "aaat", and rules a → 4 and t → 7. A four-character pattern fits at starts 0 and 1.

1. At start 0 the text window is "aa4a". The first two a characters match exactly. The third pattern a can become 4. At the last position, matching t to a would require t → a. That pair is missing, so move the start one place right.
2. At start 1 the text window is "a4a7". At offset 0, keep the first a. At offset 1, use a → 4 for the second a. At offset 2, keep the third a. Only the middle a needs a replacement.
3. At offset 3, use t → 7. All four positions now match the window, so return true.

For a failed chain, use text "c", pattern "a", and rules a → b and b → c. The only window asks for a → c. That pair is missing and this occurrence gets just one replacement, so return false.`}],s={id:2301,date:t,comparison:e,solutions:a};export{e as comparison,t as date,s as default,n as id,a as solutions};
