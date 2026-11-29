const t=`Pass counts from one column's patterns to the next. Count the tilings ending with no domino extending past a two-by-four board.

The board has two rows and width columns, with nonnegative small integer width. Count complete tilings using 2-by-1 dominoes.

**Examples**

\`\`\`text
width = 4
Output = 5
\`\`\`

\`\`\`text
width = 1
Output = 1
\`\`\`

\`\`\`text
width = 0
Output = 1
\`\`\``,n=[{title:"Count whole-board tilings",intuition:"The next column only needs to know which of its cells are already occupied. A complete board must end with no domino extending past its last column.",approach:"Start with one empty arrival. For each column distribute the four counts according to the incoming-to-outgoing pattern table and replace the old row.",hints:["Which final pattern guarantees every domino fits inside the board?"],code:`function solve(width) {
    // Patterns: 0 empty, 1 top occupied, 2 bottom occupied, 3 both occupied.
    const transitions = [[0, 3], [2], [1], [0]];
    let counts = [1, 0, 0, 0];
    for (let col = 0; col < width; col++) {
        const next = [0, 0, 0, 0];
        for (let arrival = 0; arrival < 4; arrival++) {
            for (const outgoing of transitions[arrival]) {
                next[outgoing] += counts[arrival];
            }
        }
        counts = next;
    }
    return counts[0];
}`,pythonCode:`def solve(width):
    # Patterns: 0 empty, 1 top occupied, 2 bottom occupied, 3 both occupied.
    transitions = [[0, 3], [2], [1], [0]]
    counts = [1, 0, 0, 0]
    for col in range(width):
        nextCounts = [0, 0, 0, 0]
        for arrival in range(4):
            for outgoing in transitions[arrival]:
                nextCounts[outgoing] += counts[arrival]
        counts = nextCounts
    return counts[0]`,englishPseudocode:{javascript:`FUNCTION count whole-board tilings
    Start with one way to arrive at the first column with neither cell occupied
    For every column:
        Start its outgoing counts at zero
        For each arrival pattern:
            Add its count to each outgoing pattern reachable by covering this column
        Pass those counts to the next column
    Return the final count with both cells free past the board`,python:`FUNCTION count whole-board tilings
    Start with one way to arrive at the first column with neither cell occupied
    For every column:
        Start its outgoing counts at zero
        For each arrival pattern:
            Add its count to each outgoing pattern reachable by covering this column
        Pass those counts to the next column
    Return the final count with both cells free past the board`},walkthrough:`Width 4.
Write [empty, top, bottom, both].
Begin [1,0,0,0].
Column 1 can finish empty or fill both ahead → [1,0,0,1].
Column 2: empty ends empty or both; both ends empty → [2,0,0,1].
Column 3 → [3,0,0,2].
Column 4 → [5,0,0,3].
Only 5 leave no domino outside.
Return 5.`,pythonWalkthrough:`Width 4.
Write [empty, top, bottom, both].
Begin [1,0,0,0].
Column 1 can finish empty or fill both ahead → [1,0,0,1].
Column 2: empty ends empty or both; both ends empty → [2,0,0,1].
Column 3 → [3,0,0,2].
Column 4 → [5,0,0,3].
Only 5 leave no domino outside.
Return 5.`,explanation:"A horizontal domino may cross into a real next column. After the final column, only the empty outgoing pattern represents a complete tiling; the other counts include dominoes extending beyond the board.",timeComplexity:"O(W)",spaceComplexity:"O(1)",variables:{W:"board width"},example:`width = 4
Output = 5`}],o=[{args:[4],want:5},{args:[1],want:1},{args:[0],want:1}],e={descriptionMarkdown:t,solutions:n,cases:o};export{o as cases,e as default,t as descriptionMarkdown,n as solutions};
