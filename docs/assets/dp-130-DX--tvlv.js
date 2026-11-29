const e=`List which positions in “aba” can produce the target “a”. The two matches are separate choices.

Return zero-based source positions in ascending order. The target is a single letter.

**Examples**

\`\`\`text
source = "aba"
letter = "a"
Output = [0, 2]
\`\`\`

\`\`\`text
source = "b"
letter = "a"
Output = []
\`\`\`

\`\`\`text
source = "c"
letter = "c"
Output = [0]
\`\`\``,t=[{title:"Count one matching target letter",intuition:"Each matching position forms its own one-letter subsequence, even when its letter equals one selected at another position.",approach:"Scan source positions and append the index whenever its letter matches the target.",hints:["Can two equal letters give distinct choices by occupying different positions?"],code:`function solve(source, letter) {
    let positions = [];
    for (let i = 0; i < source.length; i++) {
        if (source[i] === letter) {
            positions.push(i);
        }
    }
    return positions;
}`,pythonCode:`def solve(source, letter):
    positions = []
    for i in range(len(source)):
        if source[i] == letter:
            positions.append(i)
    return positions`,englishPseudocode:{javascript:`FUNCTION list positions that can supply one target letter
    Visit the source positions from left to right
    Whenever a position holds the target letter, record its zero-based index
    Return all recorded positions`,python:`FUNCTION list positions that can supply one target letter
    Visit the source positions from left to right
    Whenever a position holds the target letter, record its zero-based index
    Return all recorded positions`},walkthrough:`1. At index 0 the a matches. Record 0.
2. At index 1 the b cannot supply a.
3. At index 2 another a matches. Return [0,2].`,pythonWalkthrough:`1. At index 0 the a matches. Record 0.
2. At index 1 the b cannot supply a.
3. At index 2 another a matches. Return [0,2].`,explanation:"Each returned index identifies a different way to produce the same one-letter target, which is the base for counting longer target subsequences.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Length of the source word."},example:`source = "aba"
letter = "a"
Output = [0, 2]`}],n=[{args:["aba","a"],want:[0,2]},{args:["b","a"],want:[]},{args:["c","c"],want:[0]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
