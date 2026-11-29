const e=`Decide whether all letters of word occur in text in order. You may skip any text letters. Both inputs contain lowercase ASCII letters.

**Examples**

\`\`\`text
text = "coat"
word = "cat"
Output = true
\`\`\`

\`\`\`text
text = "coat"
word = "tac"
Output = false
\`\`\``,t=[{title:"Read a message in order",intuition:"Matching the earliest available copy of a wanted letter leaves the most room for the remaining letters.",approach:"Walk through text once. Advance the pointer into the wanted word only when the next letter matches.",hints:["Can one text character match two wanted positions?"],code:`function solve(text, word) {
    let pos = 0;
    for (const letter of text) {
        if (pos < word.length && word[pos] === letter) pos++;
    }
    return pos === word.length;
}`,pythonCode:`def solve(text, word):
    pos = 0
    for letter in text:
        if pos < len(word) and word[pos] == letter:
            pos += 1
    return pos == len(word)`,englishPseudocode:{javascript:`FUNCTION read a message in order
    Begin with no wanted letters matched
    For each available text letter:
        If it matches the next wanted letter, move to the following wanted letter
    Report whether every wanted letter has been matched`,python:`FUNCTION read a message in order
    Begin with no wanted letters matched
    For each available text letter:
        If it matches the next wanted letter, move to the following wanted letter
    Report whether every wanted letter has been matched`},walkthrough:`1. Reading 'coat' for 'cat', c matches c.
2. Skip o because a is wanted.
3. Then a matches a and t matches t.
4. All three letters matched.
5. Return true.`,pythonWalkthrough:`1. Reading 'coat' for 'cat', c matches c.
2. Skip o because a is wanted.
3. Then a matches a and t matches t.
4. All three letters matched.
5. Return true.`,explanation:"The text pointer moves forward on every character. The wanted pointer moves only on a match.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of letters in the available text"},example:`text = "coat"
word = "cat"
Output = true`}],n=[{args:["coat","cat"],want:!0},{args:["coat","tac"],want:!1},{args:["x",""],want:!0}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
