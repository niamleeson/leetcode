const t=`Both words contain lowercase English letters and are nonempty. A proposed word is legal if it is alphabetically later than the last word and begins with either the same letter or the very next letter. Return whether word is legal.

**Examples**

\`\`\`text
last = "art"
word = "ash"
Output = true
\`\`\`

\`\`\`text
last = "art"
word = "blue"
Output = true
\`\`\`

\`\`\`text
last = "art"
word = "cat"
Output = false
\`\`\``,e=[{title:"Check one proposed word",intuition:"Within one initial letter, compare the entire words. Moving to the next initial already guarantees alphabetical progress.",hints:["Different first letters must be consecutive."],approach:"Test whether the first letters match. For a match use a full word comparison. Otherwise compare their alphabet positions.",explanation:"These are all possible legal moves: a larger word within the same initial or any word at the next initial.",code:`function solve(last, word) {
    if (word[0] === last[0]) return word > last;
    return word.charCodeAt(0) === last.charCodeAt(0) + 1;
}`,pythonCode:`def solve(last, word):
    if word[0] == last[0]:
        return word > last
    return ord(word[0]) == ord(last[0]) + 1`,englishPseudocode:{javascript:`FUNCTION check one proposed word
    If both words begin with the same letter:
        Return whether the proposed word comes later in the dictionary.
    Return whether its initial immediately follows the last initial.`,python:`FUNCTION check one proposed word
    If both words begin with the same letter:
        Return whether the proposed word comes later in the dictionary.
    Return whether its initial immediately follows the last initial.`},walkthrough:"After art, ash is legal because it comes later among a words. After art, blue is legal because b follows a. After art, cat skips b and is illegal.",pythonWalkthrough:"After art, ash is legal because it comes later among a words. After art, blue is legal because b follows a. After art, cat skips b and is illegal.",timeComplexity:"O(L)",spaceComplexity:"O(1)",variables:{L:"maximum length of a word"},example:`last = "art"
word = "ash"
Output = true`}],a=[{args:["art","ash"],want:!0},{args:["art","blue"],want:!0},{args:["art","cat"],want:!1}],r={descriptionMarkdown:t,solutions:e,cases:a};export{a as cases,r as default,t as descriptionMarkdown,e as solutions};
