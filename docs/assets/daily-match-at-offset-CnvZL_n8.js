const e='Write solve(s, pos, word). Begin at the zero-based position pos in s. If the entire word matches there, return the position just after it. Otherwise return −1. Both strings contain lowercase English letters. The word is nonempty and pos can range from 0 through the length of s. Avoid taking a slice.\n\n**Examples**\n\n```text\nsolve("sunday", 3, "day")\nOutput = 6\n```\n\n```text\nsolve("sunset", 3, "day")\nOutput = -1\n```',t={question:"Why check whether the whole word fits before reading its letters?",answer:"If fewer letters remain than the word needs, matching the available letters would still leave part of the word unread. Checking the length up front also keeps every character access in bounds."},n=[{title:"Match one word at a given position",code:`function solve(s, pos, word) {
    if (pos + word.length > s.length) return -1;
    for (const letter of word) {
        if (s[pos] !== letter) return -1;
        pos++;
    }
    return pos;
}`,pythonCode:`def solve(s, pos, word):
    if pos + len(word) > len(s):
        return -1
    for letter in word:
        if s[pos] != letter:
            return -1
        pos += 1
    return pos`,englishPseudocode:{javascript:`FUNCTION match one word
    Return −1 if the word extends past the target
    For each letter of the word
        Return −1 if the current letter differs
        Advance the position by one
    Return the new position`,python:`FUNCTION match one word
    Return −1 if the word extends past the target
    For each letter of the word
        Return −1 if the current letter differs
        Advance the position by one
    Return the new position`},walkthrough:'In "sunday" at position 3, the word "day" fits exactly. Match d at 3, a at 4 and y at 5. Return 6, the next unread position. In "sunset" the first comparison is s against d, so return −1.',pythonWalkthrough:'In "sunday" at position 3, the word "day" fits exactly. Match d at 3, a at 4 and y at 5. Return 6, the next unread position. In "sunset" the first comparison is s against d, so return −1.',intuition:"A position tells you exactly where to resume after the previous word.",approach:"Verify the remaining length, then move the position forward once per matching letter.",hints:["If pos is 3 and the word has length 3, what is the last index you will read?"],explanation:"If fewer letters remain than the word needs, matching the available letters would still leave part of the word unread. Checking the length up front also keeps every character access in bounds.",timeComplexity:"O(w)",spaceComplexity:"O(1) auxiliary space",variables:{w:"length of the word"}}],o=[{args:["sunday",3,"day"],want:6},{args:["sunset",3,"day"],want:-1},{args:["sund",3,"day"],want:-1},{args:["rainbow",0,"rain"],want:4},{args:["a",1,"a"],want:-1},{args:["sun",0,"sum"],want:-1}],r={descriptionMarkdown:e,designCheck:t,solutions:n,cases:o};export{o as cases,r as default,e as descriptionMarkdown,t as designCheck,n as solutions};
