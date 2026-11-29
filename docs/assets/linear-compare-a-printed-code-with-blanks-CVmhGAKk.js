const t=`actual is a lowercase ASCII word. pattern contains lowercase ASCII letters and question marks. A question mark matches any one letter. Return whether the entire printed code matches the pattern.

**Examples**

\`\`\`text
actual = "cat"
pattern = "c?t"
Output = true
\`\`\`

\`\`\`text
actual = "cat"
pattern = "??"
Output = false
\`\`\``,e=[{title:"Compare a printed code with blanks",intuition:"Lengths must match first. Only a nonblank pattern position can reject a letter.",approach:"Check the lengths, then compare aligned characters and stop at a conflicting fixed letter.",hints:["May one blank match two letters?"],code:`function solve(actual, pattern) {
    if (actual.length !== pattern.length) return false;
    for (let i = 0; i < actual.length; i++) {
        if (pattern[i] !== '?' && pattern[i] !== actual[i]) return false;
    }
    return true;
}`,pythonCode:`def solve(actual, pattern):
    if len(actual) != len(pattern):
        return False
    for letter, expected in zip(actual, pattern):
        if expected != '?' and expected != letter:
            return False
    return True`,englishPseudocode:{javascript:`FUNCTION compare a printed code with blanks
    Reject when the word and pattern have different lengths
    For each aligned letter and pattern symbol:
        If the symbol is fixed and the letter differs, reject
    Accept once all positions pass`,python:`FUNCTION compare a printed code with blanks
    Reject when the word and pattern have different lengths
    For each aligned letter and pattern symbol:
        If the symbol is fixed and the letter differs, reject
    Accept once all positions pass`},walkthrough:`1. For actual 'cat' and pattern 'c?t', the first c agrees, the blank accepts a, and the final t agrees.
2. Return true.`,pythonWalkthrough:`1. For actual 'cat' and pattern 'c?t', the first c agrees, the blank accepts a, and the final t agrees.
2. Return true.`,explanation:"A blank consumes one existing position, so it never fixes a length mismatch.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"length of the code"},example:`actual = "cat"
pattern = "c?t"
Output = true`}],n=[{args:["cat","c?t"],want:!0},{args:["cat","??"],want:!1},{args:["rat","c?t"],want:!1}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
