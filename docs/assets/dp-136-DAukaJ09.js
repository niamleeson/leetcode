const e=`In “aaaaab” with {a, aa}, different choices leave the same suffix. Save whether each suffix can finish.

The dictionary contains distinct nonempty words and each can be reused.

**Examples**

\`\`\`text
text = "aaaaab"
words = ["a", "aa"]
Output = false
\`\`\`

\`\`\`text
text = "applepenapple"
words = ["apple", "pen"]
Output = true
\`\`\`

\`\`\`text
text = ""
words = []
Output = true
\`\`\``,t=[{title:"Word Break",intuition:"Once a word ends, the feasibility of the remaining text depends only on the next start position. Cache failure as well as success so unsuccessful branches are not retried.",approach:"Remember whether each suffix can finish. Reuse that saved boolean whenever another split reaches the same start.",hints:["Does a suffix’s answer depend on the words chosen before it?"],code:`function solve(text, words) {
    let memo = Array(text.length).fill(null);
    function can(start) {
        if (start === text.length) {
            return true;
        }
        if (memo[start] !== null) {
            return memo[start];
        }
        for (const word of words) {
            if (text.startsWith(word, start) && can(start + word.length)) {
                memo[start] = true;
                return true;
            }
        }
        memo[start] = false;
        return false;
    }
    return can(0);
}`,pythonCode:`def solve(text, words):
    memo = [None] * len(text)
    def can(start):
        if start == len(text):
            return True
        if memo[start] is not None:
            return memo[start]
        for word in words:
            if text.startswith(word, start) and can(start + len(word)):
                memo[start] = True
                return True
        memo[start] = False
        return False

    return can(0)`,englishPseudocode:{javascript:`FUNCTION decide whether a dictionary can split the text
    FUNCTION check a suffix from a start position
        Return true at the end of the text
        If this start already has an answer, reuse it
        For each matching word, recursively test the remainder
            On success, save and return true
        When all choices fail, save and return false
    Check the full text from the beginning`,python:`FUNCTION decide whether a dictionary can split the text
    FUNCTION check a suffix from a start position
        Return true at the end of the text
        If this start already has an answer, reuse it
        For each matching word, recursively test the remainder
            On success, save and return true
        When all choices fail, save and return false
    Check the full text from the beginning`},walkthrough:`1. For aaaaab and [a,aa], following a repeatedly visits starts 0,1,2,3,4,5.
2. At 5 the text starts with b, so save false. At 4 the one-letter choice leads to 5 and aa does not fit. Save false.
3. At 3 both choices lead to known failures 4 and 5. Save false.
4. At 2 the starts 3 and 4 fail, at 1 the starts 2 and 3 fail, and at 0 the starts 1 and 2 fail.
5. Return false.`,pythonWalkthrough:`1. For aaaaab and [a,aa], following a repeatedly visits starts 0,1,2,3,4,5.
2. At 5 the text starts with b, so save false. At 4 the one-letter choice leads to 5 and aa does not fit. Save false.
3. At 3 both choices lead to known failures 4 and 5. Save false.
4. At 2 the starts 3 and 4 fail, at 1 the starts 2 and 3 fail, and at 0 the starts 1 and 2 fail.
5. Return false.`,explanation:"A saved false value carries as much information as a saved true value. A separate unset marker distinguishes unsolved starts from known failures.",timeComplexity:"O(N × K × L)",spaceComplexity:"O(N)",variables:{N:"Length of the text.",K:"Number of distinct nonempty dictionary words.",L:"Maximum dictionary word length."},example:`text = "aaaaab"
words = ["a", "aa"]
Output = false`}],a=[{args:["aaaaab",["a","aa"]],want:!1},{args:["applepenapple",["apple","pen"]],want:!0},{args:["",[]],want:!0}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
