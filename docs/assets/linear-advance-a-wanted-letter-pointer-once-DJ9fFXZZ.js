const e=`You are matching the lowercase ASCII word as a subsequence. pos is the number of already matched letters, from zero through the word length. One new text letter arrives. Return the updated position.

**Examples**

\`\`\`text
word = "cat"
pos = 1
letter = "a"
Output = 2
\`\`\`

\`\`\`text
word = "cat"
pos = 1
letter = "t"
Output = 1
\`\`\``,t=[{title:"Advance a wanted-letter pointer once",intuition:"Only the next wanted letter can add to the matched prefix. Other text letters are skipped.",approach:"Compare the arriving letter with the next wanted letter if one remains.",hints:["If all letters have already matched, what should a new text letter change?"],code:`function solve(word, pos, letter) {
    if (pos < word.length && word[pos] === letter) return pos + 1;
    return pos;
}`,pythonCode:`def solve(word, pos, letter):
    if pos < len(word) and word[pos] == letter:
        return pos + 1
    return pos`,englishPseudocode:{javascript:`FUNCTION advance a wanted-letter pointer once
    If a wanted letter remains and the incoming letter matches it:
        Advance the wanted-letter position once
    Otherwise keep the same position
    Return the resulting position`,python:`FUNCTION advance a wanted-letter pointer once
    If a wanted letter remains and the incoming letter matches it:
        Advance the wanted-letter position once
    Otherwise keep the same position
    Return the resulting position`},walkthrough:`1. For 'cat', position 1 means 'c' is already matched.
2. The next wanted letter is 'a'.
3. Incoming 'a' advances the position to 2.
4. Return 2.`,pythonWalkthrough:`1. For 'cat', position 1 means 'c' is already matched.
2. The next wanted letter is 'a'.
3. Incoming 'a' advances the position to 2.
4. Return 2.`,explanation:"Skipping a nonmatching letter preserves the chance to match the wanted letter later.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`word = "cat"
pos = 1
letter = "a"
Output = 2`}],n=[{args:["cat",1,"a"],want:2},{args:["cat",1,"t"],want:1},{args:["cat",3,"a"],want:3}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
