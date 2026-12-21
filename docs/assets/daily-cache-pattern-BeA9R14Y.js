const e='Write solve(pattern, word). The pattern contains lowercase letters and digits 1–9, with at most three consecutive digits. Each number hides that many letters. Adjacent digits may belong to separate numbers. Return whether some reading matches the entire lowercase word. Each input has length at most 40.\n\n**Examples**\n\n```text\nsolve("11z", "abz")\nOutput = true\n```\n\n```text\nsolve("11z", "abx")\nOutput = false\n```',t={question:"Two different splits reach pattern index 3 and word index 12. Do you need to try the same suffix twice?",answer:"No. Both calls have exactly the same remaining pattern and word. Cache their result by the pair of indices."},n=[{title:"Try digit splits against one word",code:`function solve(pattern, word) {
    const memo = new Map();
    const digit = c => c >= '1' && c <= '9';
    function match(i, j) {
        if (j > word.length) return false;
        if (i === pattern.length) return j === word.length;
        const key = i + ',' + j;
        if (memo.has(key)) return memo.get(key);
        let ok = false;
        if (digit(pattern[i])) {
            let size = 0;
            for (let p = i; digit(pattern[p]); p++) {
                size = size * 10 + Number(pattern[p]);
                if (match(p + 1, j + size)) {
                    ok = true;
                    break;
                }
            }
        } else if (pattern[i] === word[j]) {
            ok = match(i + 1, j + 1);
        }
        memo.set(key, ok);
        return ok;
    }
    return match(0, 0);
}`,pythonCode:`def solve(pattern, word):
    from functools import cache
    @cache
    def match(i, j):
        if j > len(word):
            return False
        if i == len(pattern):
            return j == len(word)
        if pattern[i].isdigit():
            size = 0
            for p in range(i, len(pattern)):
                if not pattern[p].isdigit():
                    break
                size = size * 10 + int(pattern[p])
                if match(p + 1, j + size):
                    return True
            return False
        return j < len(word) and pattern[i] == word[j] and match(i + 1, j + 1)
    return match(0, 0)`,englishPseudocode:{javascript:`FUNCTION check a pattern against a known word
    FUNCTION match from two positions, reusing saved results
        Fail if the word position is past the end
        At the end of the pattern require the end of the word
        For a digit, try every possible number starting here
            Skip that many letters and try the rest of the pattern
            Succeed if any continuation matches
        For a literal, require equal letters and advance both positions
    Start at the beginning of both inputs`,python:`FUNCTION check a pattern against a known word
    FUNCTION match from two positions, reusing saved results
        Fail if the word position is past the end
        At the end of the pattern require the end of the word
        For a digit, try every possible number starting here
            Skip that many letters and try the rest of the pattern
            Succeed if any continuation matches
        For a literal, require equal letters and advance both positions
    Start at the beginning of both inputs`},walkthrough:"Try “11z” against “abz”. Reading 1 gives match(1, 1). The next 1 gives match(2, 2). Both z letters match. The two inputs end together at (3, 3). Save true and return without trying 11.",pythonWalkthrough:"For “11z” and “abz”, match(0, 0) calls match(1, 1), then match(2, 2). The z advances both to (3, 3), which returns True. The cache stores the result at each pair.",intuition:"Keep the positions you used for a single digit. When two digits touch, the only new decision is how many digits to read at once.",approach:"Compare literal letters directly. For each possible number, advance the word by its value. Memoize by the pattern and word positions.",hints:["Which word index follows the split 1 + 1?","What other reading of “11” should you try if the split fails?"],explanation:"Each number consumes a block of exactly its length, so no unmatched blanks remain between calls. The two positions determine all future choices. With two encoded patterns, the next lesson will also need the gap because either side can have unused blanks.",timeComplexity:"O(n × m)",spaceComplexity:"O(n × m) including the cache",variables:{n:"length of pattern",m:"length of word, at least one"}}],a=[{args:["11z","abz"],want:!0},{args:["11z","abx"],want:!1},{args:["11z","abcdefghijkz"],want:!0},{args:["a2","abc"],want:!0},{args:["3a","xy"],want:!1},{args:["111b","abcdefghijklz"],want:!1},{args:["x","x"],want:!0}],i={descriptionMarkdown:e,designCheck:t,solutions:n,cases:a};export{a as cases,i as default,e as descriptionMarkdown,t as designCheck,n as solutions};
