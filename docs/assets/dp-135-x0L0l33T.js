const t=`Use those suffixes for smaller calls. Return whether a word can be fully split using the supplied dictionary.

The dictionary contains distinct nonempty words and each can be reused.

**Examples**

\`\`\`text
text = "aaa"
words = ["aa", "a"]
Output = true
\`\`\`

\`\`\`text
text = "cat"
words = ["ca", "b"]
Output = false
\`\`\`

\`\`\`text
text = ""
words = ["cat"]
Output = true
\`\`\``,e=[{title:"Try every legal first word",intuition:"Choose a matching first word and let the recursive call split everything after it. One branch reaching the end proves the full split. Use distinct nonempty dictionary words.",approach:"Try each word at the current start, recursively checking only the suffix after an exact match.",hints:["If a matching word leads to a dead end, is there another word to try?"],code:`function solve(text, words) {
    function can(start) {
        if (start === text.length) {
            return true;
        }
        for (const word of words) {
            if (text.startsWith(word, start) && can(start + word.length)) {
                return true;
            }
        }
        return false;
    }
    return can(0);
}`,pythonCode:`def solve(text, words):
    def can(start):
        if start == len(text):
            return True
        for word in words:
            if text.startswith(word, start) and can(start + len(word)):
                return True
        return False

    return can(0)`,englishPseudocode:{javascript:`FUNCTION decide whether words can cover the text
    FUNCTION check the remaining suffix
        If no letters remain, return true
        For each dictionary word matching the current start:
            If the rest of the text can be split, return true
        After every choice fails, return false
    Check the suffix beginning at the first letter`,python:`FUNCTION decide whether words can cover the text
    FUNCTION check the remaining suffix
        If no letters remain, return true
        For each dictionary word matching the current start:
            If the rest of the text can be split, return true
        After every choice fails, return false
    Check the suffix beginning at the first letter`},walkthrough:`1. For aaa with [aa,a], try aa at position 0, leaving position 2.
2. At position 2 the remaining a is too short for aa. The word a fits.
3. The next position is 3, the end. Return true through both calls.`,pythonWalkthrough:`1. For aaa with [aa,a], try aa at position 0, leaving position 2.
2. At position 2 the remaining a is too short for aa. The word a fits.
3. The next position is 3, the end. Return true through both calls.`,explanation:"Success needs one complete chain of matching words. If a choice fails downstream, the caller can still test the next first word.",timeComplexity:"O(2^N × K × L)",spaceComplexity:"O(N)",variables:{N:"Length of the text.",K:"Number of distinct nonempty dictionary words.",L:"Maximum dictionary word length."},example:`text = "aaa"
words = ["aa", "a"]
Output = true`}],n=[{args:["aaa",["aa","a"]],want:!0},{args:["cat",["ca","b"]],want:!1},{args:["",["cat"]],want:!0}],r={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,r as default,t as descriptionMarkdown,e as solutions};
