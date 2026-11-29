const e=`On a three-column board, two different first moves can later bring the robots back to the same pair of columns on the same row. Given a score saved for that pair, use it for both histories.

Each nonempty history lists the [first, second] columns at rows starting from zero. saved maps "row,first,second" to the continuation score; all queried entries exist.

**Examples**

\`\`\`text
histories = [[[0, 2], [0, 1], [1, 1]], [[0, 2], [1, 2], [1, 1]]]
saved = {"2,1,1": 7}
Output = [7, 7]
\`\`\`

\`\`\`text
histories = [[[0, 1]], [[0, 1], [1, 1]]]
saved = {"0,0,1": 5, "1,1,1": 2}
Output = [5, 2]
\`\`\``,t=[{title:"Read a saved pair of endpoints",intuition:"From the same row and pair of columns the legal future moves and rewards are identical. A saved continuation can serve histories that collected different earlier rewards.",approach:"For each history, read the last column pair and its row, then fetch the corresponding saved continuation.",hints:["Do earlier column choices change a move from the final pair?"],code:`function solve(histories, saved) {
    const scores = [];
    for (const path of histories) {
        const row = path.length - 1;
        const [a, b] = path[row];
        scores.push(saved[[row, a, b].join(",")]);
    }
    return scores;
}`,pythonCode:`def solve(histories, saved):
    scores = []
    for path in histories:
        row = len(path) - 1
        a, b = path[row]
        scores.append(saved[f"{row},{a},{b}"])
    return scores`,englishPseudocode:{javascript:`FUNCTION read a saved pair of endpoints
    For each supplied path history:
        Read the row and the two columns at its final entry
        Look up the saved continuation for that state
    Return one continuation per history in its original order`,python:`FUNCTION read a saved pair of endpoints
    For each supplied path history:
        Read the row and the two columns at its final entry
        Look up the saved continuation for that state
    Return one continuation per history in its original order`},walkthrough:`Path 0 visits (0,2)→(0,1)→(1,1), while path 1 visits (0,2)→(1,2)→(1,1).
Both end on row 2 at columns 1 and 1.
Each reads the entry "2,1,1" worth 7.
Return [7,7].`,pythonWalkthrough:`Path 0 visits (0,2)→(0,1)→(1,1), while path 1 visits (0,2)→(1,2)→(1,1).
Both end on row 2 at columns 1 and 1.
Each reads the entry "2,1,1" worth 7.
Return [7,7].`,explanation:"The lookup represents only future rewards. Two histories with different earlier earnings can reuse it and add those earlier earnings separately when a complete-trip score is needed.",timeComplexity:"O(P)",spaceComplexity:"O(P)",variables:{P:"number of supplied histories; row and column indices use machine-sized integers"},example:`histories = [[[0, 2], [0, 1], [1, 1]], [[0, 2], [1, 2], [1, 1]]]
saved = {"2,1,1": 7}
Output = [7, 7]`}],n=[{args:[[[[0,2],[0,1],[1,1]],[[0,2],[1,2],[1,1]]],{"2,1,1":7}],want:[7,7]},{args:[[[[0,1]],[[0,1],[1,1]]],{"0,0,1":5,"1,1,1":2}],want:[5,2]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
