const e=`On the next row, each robot has two legal destinations. List the four pairs and score each using the shared-landing rule.

Supply lists of legal destination columns for each robot and the next row’s rewards. Return [first column, second column, reward] for each pair.

**Examples**

\`\`\`text
row = [2, 5, 1]
firstMoves = [0, 1]
secondMoves = [1, 2]
Output = [[0, 1, 7], [0, 2, 3], [1, 1, 5], [1, 2, 6]]
\`\`\`

\`\`\`text
row = [3]
firstMoves = [0]
secondMoves = [0]
Output = [[0, 0, 3]]
\`\`\``,o=[{title:"Choose one joint move",intuition:"The choices are independent until the robots land. Pair every legal first destination with every legal second destination and apply the shared-cell rule to each pair.",approach:"Use the first robot’s legal columns as the outer loop and the second robot’s as the inner loop. Score and record each ordered pair.",hints:["Fix a destination for the first robot before listing the choices for the second."],code:`function solve(row, firstMoves, secondMoves) {
    const choices = [];
    for (const a of firstMoves) {
        for (const b of secondMoves) {
            let score = row[a];
            if (a !== b) score += row[b];
            choices.push([a, b, score]);
        }
    }
    return choices;
}`,pythonCode:`def solve(row, firstMoves, secondMoves):
    choices = []
    for a in firstMoves:
        for b in secondMoves:
            score = row[a]
            if a != b:
                score += row[b]
            choices.append([a, b, score])
    return choices`,englishPseudocode:{javascript:`FUNCTION choose one joint move
    Begin with no recorded joint moves
    For each possible first landing:
        For each possible second landing:
            Score the first cell, adding the second only when its column differs
            Record both columns and their total reward
    Return the choices in the input iteration order`,python:`FUNCTION choose one joint move
    Begin with no recorded joint moves
    For each possible first landing:
        For each possible second landing:
            Score the first cell, adding the second only when its column differs
            Record both columns and their total reward
    Return the choices in the input iteration order`},walkthrough:`Row [2,5,1].
First robot can land at 0 or 1; second at 1 or 2.
Pair (0,1) earns 7; (0,2) earns 3; (1,1) earns 5 once; (1,2) earns 6.
Return [[0,1,7],[0,2,3],[1,1,5],[1,2,6]].`,pythonWalkthrough:`Row [2,5,1].
First robot can land at 0 or 1; second at 1 or 2.
Pair (0,1) earns 7; (0,2) earns 3; (1,1) earns 5 once; (1,2) earns 6.
Return [[0,1,7],[0,2,3],[1,1,5],[1,2,6]].`,explanation:"Keeping the robots’ order matters to their future reach. The pairs may exchange columns and still describe distinct assignments, while the collected value for a coincident pair is credited once.",timeComplexity:"O(A × B)",spaceComplexity:"O(A × B)",variables:{A:"number of first-robot destinations",B:"number of second-robot destinations"},example:`row = [2, 5, 1]
firstMoves = [0, 1]
secondMoves = [1, 2]
Output = [[0, 1, 7], [0, 2, 3], [1, 1, 5], [1, 2, 6]]`}],n=[{args:[[2,5,1],[0,1],[1,2]],want:[[0,1,7],[0,2,3],[1,1,5],[1,2,6]]},{args:[[3],[0],[0]],want:[[0,0,3]]}],t={descriptionMarkdown:e,solutions:o,cases:n};export{n as cases,t as default,e as descriptionMarkdown,o as solutions};
