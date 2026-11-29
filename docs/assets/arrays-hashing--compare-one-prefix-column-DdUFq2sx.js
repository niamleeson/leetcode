const e=`Given a nonempty list of lowercase ASCII words and a nonnegative position, decide whether every word has the same letter there. A missing letter makes the answer false.

**Examples**

\`\`\`text
words = ["flow", "fly", "far"]
col = 1
Output = false
\`\`\`

\`\`\`text
words = ["bat", "bag"]
col = 1
Output = true
\`\`\`

\`\`\`text
words = ["a", ""]
col = 0
Output = false
\`\`\``,n=[{title:"Compare one prefix column",intuition:"A shared prefix grows one column at a time. Every word must agree in the current column.",approach:"If the first word ends before this column, return false. Return true once every word agrees.",hints:["Check that a word reaches the column before reading its letter."],code:`function solve(words, col) {
    if (col >= words[0].length) {
        return false;
    }
    const letter = words[0][col];
    for (const word of words) {
        if (col >= word.length || word[col] !== letter) {
            return false;
        }
    }
    return true;
}`,pythonCode:`def solve(words, col):
    if col >= len(words[0]):
        return False
    letter = words[0][col]
    for word in words:
        if col >= len(word) or word[col] != letter:
            return False
    return True`,englishPseudocode:{javascript:`FUNCTION compare one prefix column
    If the first word ends before this column, return false
    Remember its letter
    For each word:
        If this column is missing or its letter differs, return false
    Return true once every word agrees`,python:`FUNCTION compare one prefix column
    If the first word ends before this column, return false
    Remember its letter
    For each word:
        If this column is missing or its letter differs, return false
    Return true once every word agrees`},walkthrough:`At column 1 the first word, flow, supplies l.
flow has l, and fly has l.
far has a. Return false at this mismatch.`,pythonWalkthrough:`At column 1 the first word, flow, supplies l.
flow has l, and fly has l.
far has a. Return false at this mismatch.`,explanation:"One disagreement is enough to stop extending the shared prefix. Agreement in one column is useful once earlier columns have already matched.",timeComplexity:"O(W)",spaceComplexity:"O(1)",variables:{W:"Number of words."},example:`words = ["flow", "fly", "far"]
col = 1
Output = false`}],r=[{args:[["flow","fly","far"],1],want:!1},{args:[["bat","bag"],1],want:!0},{args:[["a",""],0],want:!1}],t={descriptionMarkdown:e,solutions:n,cases:r};export{r as cases,t as default,e as descriptionMarkdown,n as solutions};
