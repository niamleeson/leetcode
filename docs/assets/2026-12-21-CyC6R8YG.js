const e="2026-12-21",a=2060,t={kind:"same-approach",summary:"Both solutions use two positions and a signed length difference to describe a partial match.",details:["The catalog fills a table of reachable differences for each pair of positions.","The daily solution explores one choice at a time and reuses earlier results. It can return as soon as one interpretation works."]},n=[{title:"Track unmatched letters with a memoized search",code:`var possiblyEquals = function(s1, s2) {
    const seen = new Set();
    const digit = c => c >= '1' && c <= '9';

    function match(i, j, gap) {
        if (i === s1.length && j === s2.length) return gap === 0;
        const key = i + ',' + j + ',' + gap;
        if (seen.has(key)) return false;
        seen.add(key);

        if (gap <= 0 && digit(s1[i])) {
            let size = 0;
            for (let p = i; digit(s1[p]); p++) {
                size = size * 10 + Number(s1[p]);
                if (match(p + 1, j, gap + size)) return true;
            }
            return false;
        }
        if (gap >= 0 && digit(s2[j])) {
            let size = 0;
            for (let p = j; digit(s2[p]); p++) {
                size = size * 10 + Number(s2[p]);
                if (match(i, p + 1, gap - size)) return true;
            }
            return false;
        }

        if (gap > 0) return j < s2.length && match(i, j + 1, gap - 1);
        if (gap < 0) return i < s1.length && match(i + 1, j, gap + 1);
        if (s1[i] !== s2[j]) return false;
        return match(i + 1, j + 1, 0);
    }

    return match(0, 0, 0);
};`,pythonCode:`class Solution:
    def possiblyEquals(self, s1: str, s2: str) -> bool:
        from functools import cache
        n, m = len(s1), len(s2)

        @cache
        def match(i, j, gap):
            if i == n and j == m:
                return gap == 0

            if gap <= 0 and i < n and s1[i].isdigit():
                size = 0
                for p in range(i, n):
                    if not s1[p].isdigit():
                        break
                    size = size * 10 + int(s1[p])
                    if match(p + 1, j, gap + size):
                        return True
                return False
            if gap >= 0 and j < m and s2[j].isdigit():
                size = 0
                for p in range(j, m):
                    if not s2[p].isdigit():
                        break
                    size = size * 10 + int(s2[p])
                    if match(i, p + 1, gap - size):
                        return True
                return False

            if gap > 0:
                return j < m and match(i, j + 1, gap - 1)
            if gap < 0:
                return i < n and match(i + 1, j, gap + 1)
            if i == n or j == m or s1[i] != s2[j]:
                return False
            return match(i + 1, j + 1, 0)

        return match(0, 0, 0)`,intuition:"Read “3” as three blank spaces. Against “ab1”, the a and b fill two spaces. The 1 fills the last one. There is no need to choose a letter for each blank. Keep just the number of spaces left and which side has them. The tricky part is that “12” could mean twelve blanks or one followed by two.",approach:"Search from (i, j, gap). The gap is the decoded length read from s1 minus the length read from s2. A positive gap means s1 has blanks for s2 to fill. A negative gap means s2 has blanks for s1. Read a number only on a side that is level or behind. Try each possible end of that number. When no eligible digit remains, use a letter to fill a blank or compare two letters at gap zero. Remember the result of each state.",hints:["How many unknown letters would be left after matching “4” with “ab”?","What two totals can the digits “12” represent? Try both before rejecting a match.","If you have reached the same two indices with the same gap before, can the remaining choices depend on how you got there?"],explanation:`Every position already covered by both sides has been matched. A position covered by only one side must be an unknown letter, because a literal is consumed only against a matching literal or a blank. All remaining blanks are interchangeable, so the two indices and the signed gap capture everything the next step needs.

At a digit, try every nonempty prefix of the digit run. The remaining digits can start another number later. Reading from the side that is behind keeps the unmatched part on just one side. When both sides start with digits and the gap is zero, either number could be read first. Choosing s1 first still allows every pairing of lengths.

Every call advances at least one index. JavaScript can skip a repeated state because a previous visit must have finished unsuccessfully or the whole search would already have succeeded. Python caches the return value directly. A path succeeds only when both strings end with no unmatched blanks.`,timeComplexity:"O(n × m × d)",spaceComplexity:"O(n × m × d + n + m)",variables:{n:"length of s1",m:"length of s2",d:"number of possible signed gaps, at most 1,999"},timeComplexityBreakdown:{variables:"n and m count encoded characters. The gap ranges from −999 to 999, so d is at most 1,999.",phases:[{label:"Remember each reachable combination of indices and gap",cost:"O((n + 1) × (m + 1) × d)"},{label:"Try at most three digit prefixes or one letter transition",cost:"O(1) per state"}],simplifications:["Only a side that is level or behind can read a number. Adding at most 999 positions in that direction keeps the absolute gap at most 999.","With positive input lengths the number of states is O(n × m × d). A successful path may stop earlier."],note:"The cache holds reachable states. The deepest call chain advances at most n + m times."},example:`s1 = "a12b"
s2 = "a9xyzb"
Output = true`,notes:["A positive gap means s1 is ahead. A negative gap means s2 is ahead.","For this example, one original is “a” followed by nine “q” letters and “xyzb”.","The absolute gap is bounded by the largest single number, even when the full decoded string is much longer."],walkthrough:`s1 = "a12b", s2 = "a9xyzb". Write each call as (i, j, gap).

1. Start at (0, 0, 0). The two letters a agree. Advance to (1, 1, 0).
2. Try the first digit 1 on the left. This gives (2, 1, 1). Read 9 on the right to reach (2, 2, −8).
3. Read the remaining 2 on the left. At (3, 2, −6), the letter b can fill one blank. This gives (4, 2, −5). The left side is empty and still needs five letters. This choice fails.
4. Return to (1, 1, 0). Extend size from 1 to 12. Now (3, 1, 12) can read 9 on the right, giving (3, 2, 3).
5. The right letters x, y and z fill the three remaining blanks. The states are (3, 3, 2), (3, 4, 1), then (3, 5, 0).
6. Both letters b match. At (4, 6, 0) both strings are finished. Return true.`,pythonWalkthrough:`Use match(i, j, gap) on "a12b" and "a9xyzb". The cache stores the result for each triple.

1. The leading a matches. Call match(1, 1, 0).
2. First try size = 1. After reading 9 on the right, match(2, 2, −8) still needs eight positions from the left.
3. Reading 2 changes the gap to −6. Reading b changes it to −5. At match(4, 2, −5) there is no left letter, so this branch returns False.
4. The loop at match(1, 1, 0) continues. size = 1 × 10 + 2 = 12. Call match(3, 1, 12), then match(3, 2, 3) after reading 9.
5. Read x, y and z on the right. The gap falls from 3 to 2, 1 and 0. At match(3, 5, 0) both letters are b.
6. Advance both indices. match(4, 6, 0) returns True, which passes back through the cached calls.`,englishPseudocode:{javascript:`FUNCTION decide whether the two encodings can agree
    FUNCTION match the remaining strings at positions i and j with a signed gap
        If both strings ended, return whether the gap is zero
        Skip a state visited before and remember each new state
        If the first string can read a number and is not ahead
            Try every numeric prefix and add its length to the gap
            Return true if any continuation works, otherwise return false
        If the second string can read a number and is not ahead
            Try every numeric prefix and subtract its length from the gap
            Return true if any continuation works, otherwise return false
        If the first string is ahead, consume one letter on the second side or fail
        If the second string is ahead, consume one letter on the first side or fail
        If the next letters differ or one is missing, return false
        Advance both positions with a gap of zero
    Start both positions and the gap at zero`,python:`CLASS Solution
    FUNCTION decide whether the two encodings can agree
        FUNCTION match the remaining strings at positions i and j with a signed gap
            If both strings ended, return whether the gap is zero
            Reuse the cached result if this state has already been evaluated
            If the first string can read a number and is not ahead
                Try every numeric prefix and add its length to the gap
                Return true if any continuation works, otherwise return false
            If the second string can read a number and is not ahead
                Try every numeric prefix and subtract its length from the gap
                Return true if any continuation works, otherwise return false
            If the first string is ahead, consume one letter on the second side or fail
            If the second string is ahead, consume one letter on the first side or fail
            If the next letters differ or one is missing, return false
            Advance both positions with a gap of zero
        Start both positions and the gap at zero`}}],s={date:e,id:2060,comparison:t,solutions:n};export{t as comparison,e as date,s as default,a as id,n as solutions};
