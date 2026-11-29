const t=`For a nonempty lowercase ASCII word and a valid start, count how many consecutive letters from start match the beginning of the word.

**Examples**

\`\`\`text
word = "ababa"
start = 2
Output = 3
\`\`\`

\`\`\`text
word = "cake"
start = 1
Output = 0
\`\`\``,e=[{title:"Count matching letters from a start",intuition:"A matching prefix ends at the first unequal letter or at the end of the word.",approach:"Advance both comparisons together and count how many pairs match.",hints:["Where does the second copy begin?"],code:`function solve(word, start) {
    let size = 0;
    while (start + size < word.length && word[size] === word[start + size]) {
        size++;
    }
    return size;
}`,pythonCode:`def solve(word, start):
    size = 0
    while start + size < len(word) and word[size] == word[start + size]:
        size += 1
    return size`,englishPseudocode:{javascript:`FUNCTION count matching letters from a start
    Begin with no letters matched
    While there is another letter at the given start and it matches the next prefix letter:
        Extend the match by one
    Return the matched length`,python:`FUNCTION count matching letters from a start
    Begin with no letters matched
    While there is another letter at the given start and it matches the next prefix letter:
        Extend the match by one
    Return the matched length`},walkthrough:`1. For 'ababa' at start 2, compare a with a, b with b, and a with a.
2. The second copy has reached the end.
3. Return 3.`,pythonWalkthrough:`1. For 'ababa' at start 2, compare a with a, b with b, and a with a.
2. The second copy has reached the end.
3. Return 3.`,explanation:"The two copies can overlap because the original word stays unchanged.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"word length"},example:`word = "ababa"
start = 2
Output = 3`}],n=[{args:["ababa",2],want:3},{args:["cake",1],want:0},{args:["x",0],want:1}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
