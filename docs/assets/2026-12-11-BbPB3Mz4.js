const a=3983,e="2026-12-11",t={kind:"same-approach",summary:"Both solutions scan the text once and keep two matched prefix lengths, one for exact matches and one allowing a replacement.",details:["The catalog uses a text index and stops its loop when the match is complete or the text ends.","Both daily solutions reject a longer pattern up front. JavaScript checks whether a replacement improves the match only when the next letter differs. Python compares the two possible lengths with max. Both use the exact length from before the current letter."]},n=[{title:"Track the longest prefix with and without a replacement",code:`var canMakeSubsequence = function(s, t) {
    if (s.length > t.length) return false;

    let exact = 0;
    let withOne = 0;

    for (const letter of t) {
        // Continue matching without another replacement.
        if (s[withOne] === letter) {
            withOne++;
        }
        // Use a replacement if it improves the current match.
        else if (exact + 1 > withOne) {
            withOne = exact + 1;
        }

        // Match without using any replacement.
        if (s[exact] === letter) {
            exact++;
        }

        if (withOne === s.length) return true;
    }

    return false;
};`,pythonCode:`class Solution:
    def canMakeSubsequence(self, s: str, t: str) -> bool:
        if len(s) > len(t):
            return False

        exact = 0
        with_one = 0
        for letter in t:
            use_here = exact + 1
            if s[with_one] == letter:
                with_one += 1
            with_one = max(with_one, use_here)

            if s[exact] == letter:
                exact += 1
            if with_one == len(s):
                return True
        return False`,intuition:"Suppose you are looking for “abc” inside “xayc”. You could turn a into x immediately. You could also skip x, match the real a, and save the replacement for b. Keeping one matched length for each allowance lets both possibilities survive as you read the text.",approach:"Scan t from left to right. Track how many leading letters of s can match exactly and how many can match with at most one change. At each text letter, the second count can grow by an exact match. It can also reach the previous exact count plus one by making the next pattern letter match here. Take the larger count, then update the exact count. Return true when the entire pattern fits.",hints:["Which string can skip letters, and which string has to match from its first letter through its last?","If you spend the replacement on the current text letter, how many pattern letters must you have matched exactly before reaching it?","Keep the best length for each allowance. Can the current text position count twice if you increase the exact length before calculating the replacement candidate?"],englishPseudocode:{javascript:`FUNCTION check whether the pattern can fit with at most one replacement
    If the pattern is longer than the text, return false
    Start both matched lengths at zero

    For each letter in the text, from left to right
        If the letter matches the next pattern letter in the one-change match
            Increase the one-change length by one
        Otherwise, if the previous exact length plus one exceeds the one-change length
            Set the one-change length to the previous exact length plus one

        If the letter matches the next pattern letter in the exact match
            Increase the exact length by one
        If the one-change length reaches the entire pattern, return true

    Return false`,python:`CLASS Solution
    FUNCTION check whether the pattern can fit with at most one replacement
        If the pattern is longer than the text, return false
        Start both matched lengths at zero

        For each letter in the text, from left to right
            Take the previous exact length plus one as a candidate for using the replacement here
            If the text letter matches the next pattern letter in the one-change match
                Increase the one-change length by one
            Keep the larger of the one-change length and the candidate
            If the text letter matches the next pattern letter in the exact match
                Increase the exact length by one
            If the one-change length reaches the entire pattern, return true

        Return false`},explanation:`After each text position, each counter gives the longest prefix of s matched under its allowance. For the exact count, the new text letter either matches the next needed letter or can be skipped. For the one-change count, skipping also preserves the previous result. An exact match can extend that result by one. A replacement can instead extend the previous exact prefix by one because the next pattern letter may become any text letter. These options cover every way the current text position can be used.

The one-change count is always at least the exact count, since an exact match also qualifies. When the current letter extends the one-change count, its new length is already at least the previous exact count plus one. This is why JavaScript checks the replacement only on a mismatch. Use the exact count from before this letter when considering a replacement. Both matches must draw on letters strictly before the current position when claiming it as their next match. Each count represents a maximum, so the one-change count can finish even when the winning subsequence uses zero changes.`,timeComplexity:"O(N)",spaceComplexity:"O(1) auxiliary space",variables:{N:"number of letters in the text t",M:"number of letters in the pattern s"},timeComplexityBreakdown:{variables:"N is the length of t and M is the length of s.",phases:[{label:"Compare the lengths and initialize two counters",cost:"O(1)"},{label:"Read up to N text letters and update both counters once per letter",cost:"O(N)"}],simplifications:["O(1) + O(N) = O(N) in the worst case."],note:"The algorithm reads pattern characters by index and stores only counters and the current letter. A pattern longer than the text is rejected immediately."},example:`s = "abc"
t = "xayc"
Output = true`,walkthrough:`Use s = "abc" and t = "xayc". Each pair below gives the longest prefix length with zero changes, then the longest with at most one. Start at (0, 0).

1. Read x. An exact match still needs a. The one-change option can replace a with x and match the first pattern letter. The lengths become (0, 1).
2. Read a. The exact option can skip the earlier x and match this a. The one-change option cannot extend its previous length 1 because its next letter is b. Both lengths are now 1.
3. Read y. The exact option still needs b. From the previous exact length 1, replace b with y to reach length 2. This choice skipped x and matched a unchanged, so the replacement is available. The lengths are (1, 2).
4. Read c. The one-change option matches the last letter exactly and reaches length 3. Return true. The matched text positions are 1, 2, and 3, spelling “ayc”.

For a failure, try s = "abc" and t = "axz". After a, both lengths are 1. Using x for b takes the one-change length to 2. The final z cannot match the remaining c. Spending the replacement at z from the exact length 1 still gives only 2, so return false.`,pythonWalkthrough:`Use s = "abc" and t = "xayc". Each pair below gives the longest prefix length with zero changes, then the longest with at most one. Start at (0, 0).

1. Read x. An exact match still needs a. The one-change option can replace a with x and match the first pattern letter. The lengths become (0, 1).
2. Read a. The exact option can skip the earlier x and match this a. The one-change option cannot extend its previous length 1 because its next letter is b. Both lengths are now 1.
3. Read y. The exact option still needs b. From the previous exact length 1, replace b with y to reach length 2. This choice skipped x and matched a unchanged, so the replacement is available. The lengths are (1, 2).
4. Read c. The one-change option matches the last letter exactly and reaches length 3. Return true. The matched text positions are 1, 2, and 3, spelling “ayc”.

For a failure, try s = "abc" and t = "axz". After a, both lengths are 1. Using x for b takes the one-change length to 2. The final z cannot match the remaining c. Spending the replacement at z from the exact length 1 still gives only 2, so return false.`}],h={id:3983,date:e,comparison:t,solutions:n};export{t as comparison,e as date,h as default,a as id,n as solutions};
