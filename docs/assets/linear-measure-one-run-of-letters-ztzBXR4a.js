const t=`Given a lowercase ASCII word and a valid character position, return the length of the consecutive equal-letter run starting at that position.

**Examples**

\`\`\`text
word = "abbba"
start = 1
Output = 3
\`\`\`

\`\`\`text
word = "z"
start = 0
Output = 1
\`\`\``,e=[{title:"Measure one run of letters",intuition:"The first different letter belongs to the next run.",approach:"Remember the starting letter and advance until it changes or the word ends.",hints:["Can the final run end at the last character?"],code:`function solve(word, start) {
    let end = start + 1;
    while (end < word.length && word[end] === word[start]) end++;
    return end - start;
}`,pythonCode:`def solve(word, start):
    end = start + 1
    while end < len(word) and word[end] == word[start]:
        end += 1
    return end - start`,englishPseudocode:{javascript:`FUNCTION measure one run of letters
    Keep the letter at the requested start
    Advance over every immediately following copy of that letter
    Return how many positions the run covered`,python:`FUNCTION measure one run of letters
    Keep the letter at the requested start
    Advance over every immediately following copy of that letter
    Return how many positions the run covered`},walkthrough:`1. For 'abbba' at position 1, positions 1, 2 and 3 each hold b.
2. Position 4 holds a and ends the run.
3. Return 3.`,pythonWalkthrough:`1. For 'abbba' at position 1, positions 1, 2 and 3 each hold b.
2. Position 4 holds a and ends the run.
3. Return 3.`,explanation:"Returning the run length lets a later scan skip the entire run in one step.",timeComplexity:"O(K)",spaceComplexity:"O(1)",variables:{K:"length of the run beginning at the given position"},example:`word = "abbba"
start = 1
Output = 3`}],n=[{args:["abbba",1],want:3},{args:["z",0],want:1},{args:["abb",2],want:1}],r={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,r as default,t as descriptionMarkdown,e as solutions};
