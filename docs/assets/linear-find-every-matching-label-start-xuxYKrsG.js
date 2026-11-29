const t=`Return all starting indices where a nonempty label appears in lowercase ASCII text. Overlapping occurrences count.

**Examples**

\`\`\`text
text = "aaaa"
label = "aa"
Output = [0, 1, 2]
\`\`\`

\`\`\`text
text = "ab"
label = "abc"
Output = []
\`\`\``,a=[{title:"Find every matching label start",intuition:"Each possible starting position is its own candidate, including one immediately after a match.",approach:"Try each start where the entire label fits and compare letters until a mismatch or a full match.",hints:["After matching at one location, could the next location also match?"],code:`function solve(text, label) {
    const starts = [];
    for (let i = 0; i + label.length <= text.length; i++) {
        let j = 0;
        while (j < label.length && text[i + j] === label[j]) j++;
        if (j === label.length) starts.push(i);
    }
    return starts;
}`,pythonCode:`def solve(text, label):
    starts = []
    for i in range(len(text) - len(label) + 1):
        j = 0
        while j < len(label) and text[i + j] == label[j]:
            j += 1
        if j == len(label):
            starts.append(i)
    return starts`,englishPseudocode:{javascript:`FUNCTION find every matching label start
    Create an empty list of matches
    For each start with room for the full label:
        Count matching letters until the label ends or a letter differs
        If every letter matched, record this start
    Return the matching starts`,python:`FUNCTION find every matching label start
    Create an empty list of matches
    For each start with room for the full label:
        Count matching letters until the label ends or a letter differs
        If every letter matched, record this start
    Return the matching starts`},walkthrough:`1. For 'aaaa' and 'aa', start 0 matches both letters.
2. Start 1 matches both again.
3. Start 2 also matches both.
4. Start 3 has too little room.
5. Return [0, 1, 2].`,pythonWalkthrough:`1. For 'aaaa' and 'aa', start 0 matches both letters.
2. Start 1 matches both again.
3. Start 2 also matches both.
4. Start 3 has too little room.
5. Return [0, 1, 2].`,explanation:"Moving one position after each attempt includes overlapping matches.",timeComplexity:"O(N × M)",spaceComplexity:"O(R)",variables:{N:"text length",M:"label length",R:"number of reported matches"},example:`text = "aaaa"
label = "aa"
Output = [0, 1, 2]`}],e=[{args:["aaaa","aa"],want:[0,1,2]},{args:["ab","abc"],want:[]},{args:["aba","b"],want:[1]}],n={descriptionMarkdown:t,solutions:a,cases:e};export{e as cases,n as default,t as descriptionMarkdown,a as solutions};
