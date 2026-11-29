const e=`Compare “a” with the prefixes of “ba”. For each prefix return whether there is a matching position and the length of the longest shared subsequence.

letter is one character. Return [match exists, length] for the empty prefix and then every longer prefix.

**Examples**

\`\`\`text
letter = "a"
word = "ba"
Output = [[false, 0], [false, 0], [true, 1]]
\`\`\`

\`\`\`text
letter = "b"
word = "bb"
Output = [[false, 0], [true, 1], [true, 1]]
\`\`\``,t=[{title:"Match one letter against a word",intuition:"One letter can contribute at most one match. Once an earlier prefix contains it, every longer prefix can still choose that position.",approach:"Scan the word and retain whether the searched letter has appeared. Return a record after every prefix, including the empty prefix.",hints:["After the first match, can a longer prefix still use the same position?"],code:`function solve(letter, word) {
    let seen = false;
    let answers = [[false, 0]];
    for (const ch of word) {
        if (ch === letter) {
            seen = true;
        }
        answers.push([seen, Number(seen)]);
    }
    return answers;
}`,pythonCode:`def solve(letter, word):
    seen = False
    answers = [[False, 0]]
    for ch in word:
        if ch == letter:
            seen = True
        answers.append([seen, int(seen)])
    return answers`,englishPseudocode:{javascript:`FUNCTION compare a single letter with all prefixes of a word
    Record no match of length zero for the empty prefix
    Read each next letter:
        Remember if the searched letter appears
        Record whether a match exists and its length of zero or one
    Return the records in prefix order`,python:`FUNCTION compare a single letter with all prefixes of a word
    Record no match of length zero for the empty prefix
    Read each next letter:
        Remember if the searched letter appears
        Record whether a match exists and its length of zero or one
    Return the records in prefix order`},walkthrough:`1. Begin with the empty prefix: [false,0].
2. Read b. The prefix b still has no a, so record [false,0].
3. Read a. The prefix ba contains a, so record [true,1].
4. Return [[false,0],[false,0],[true,1]].`,pythonWalkthrough:`1. Begin with the empty prefix: [false,0].
2. Read b. The prefix b still has no a, so record [false,0].
3. Read a. The prefix ba contains a, so record [true,1].
4. Return [[false,0],[false,0],[true,1]].`,explanation:"Once a match exists, longer prefixes can keep that position by skipping additional letters. Matching more copies cannot exceed a one-letter target.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of letters in the word."},example:`letter = "a"
word = "ba"
Output = [[false, 0], [false, 0], [true, 1]]`}],r=[{args:["a","ba"],want:[[!1,0],[!1,0],[!0,1]]},{args:["b","bb"],want:[[!1,0],[!0,1],[!0,1]]}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
