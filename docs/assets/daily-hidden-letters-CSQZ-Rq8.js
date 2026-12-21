const e='Write solve(pattern, word). Each digit from 1 to 9 hides exactly that many letters. Every other character is a lowercase letter that must match. The digits are never adjacent. Return whether the pattern can spell the whole lowercase word.\n\n**Examples**\n\n```text\nsolve("a2d", "abcd")\nOutput = true\n```\n\n```text\nsolve("a2d", "abce")\nOutput = false\n```',t={question:"If “a2” matches the first three letters of “abcd”, is the answer true?",answer:"No. The final d is still unmatched. Finishing the pattern is only enough when the word ends too."},a=[{title:"Match blanks against a known word",code:`function solve(pattern, word) {
    let pos = 0;
    for (const c of pattern) {
        if (c >= '1' && c <= '9') {
            pos += Number(c);
        } else {
            if (word[pos] !== c) return false;
            pos++;
        }
        if (pos > word.length) return false;
    }
    return pos === word.length;
}`,pythonCode:`def solve(pattern, word):
    pos = 0
    for c in pattern:
        if c.isdigit():
            pos += int(c)
        else:
            if pos == len(word) or word[pos] != c:
                return False
            pos += 1
        if pos > len(word):
            return False
    return pos == len(word)`,englishPseudocode:{javascript:`FUNCTION match a pattern to a word
    Start at the first letter of the word
    For each pattern character
        For a digit, advance by that number
        For a letter, require a match and advance by one
        Fail if the position is past the end
    Return whether the word ends here`,python:`FUNCTION match a pattern to a word
    Start at the first letter of the word
    For each pattern character
        For a digit, advance by that number
        For a letter, require a match and advance by one
        Fail if the position is past the end
    Return whether the word ends here`},walkthrough:"Match “a2d” to “abcd”. The a moves pos to 1. The 2 skips b and c, moving pos to 3. The d matches word[3]. Now pos = 4, so return true.",pythonWalkthrough:'For “a2d” and “abcd”, match word[0] and set pos to 1. Add int("2") to reach 3. Match word[3] and reach 4. The word has length 4, so return True.',intuition:"A digit tells you how many places to skip. The hidden letters can be anything.",approach:"Keep the next unread position in the word. Skip a block on a digit and compare a single letter otherwise.",hints:["Where does the next comparison take place after a digit?","Could there be letters left when the pattern ends?"],explanation:"The first pos characters of the word already fit the pattern prefix. A literal extends that match only if the next letter agrees. A digit can consume any block of the requested length. Exact exhaustion proves the full match.",timeComplexity:"O(n)",spaceComplexity:"O(1) extra space",variables:{n:"number of pattern characters"}}],n=[{args:["a2d","abcd"],want:!0},{args:["a2d","abce"],want:!1},{args:["3","cat"],want:!0},{args:["4","cat"],want:!1},{args:["a2","abcd"],want:!1},{args:["2b1","aabc"],want:!0},{args:["x","x"],want:!0}],r={descriptionMarkdown:e,designCheck:t,solutions:a,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as designCheck,a as solutions};
