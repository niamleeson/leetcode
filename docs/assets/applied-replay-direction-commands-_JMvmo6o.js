const n='A courier starts at [0, 0] on an unbounded grid. Commands form a string of U, R, D and L moves. Rows increase downward. Return the courier’s final [row, column].\n\n**Examples**\n\n```text\ncommands = "RUUL"\nOutput = [-2, 0]\n```\n\n```text\ncommands = ""\nOutput = [0, 0]\n```',e=[{title:"Trace a delivery route",intuition:"The next command starts from the position reached by the previous one.",approach:"Begin at row zero and column zero. For every direction in order: Move one square along the corresponding axis. Return the final row and column.",hints:["Only the current row and column are needed."],code:`function solve(commands) {
    let row = 0;
    let col = 0;
    for (const direction of commands) {
        if (direction === "U") row--;
        else if (direction === "D") row++;
        else if (direction === "L") col--;
        else col++;
    }
    return [row, col];
}`,pythonCode:`def solve(commands):
    row = col = 0
    for direction in commands:
        if direction == "U":
            row -= 1
        elif direction == "D":
            row += 1
        elif direction == "L":
            col -= 1
        else:
            col += 1
    return [row, col]`,englishPseudocode:{javascript:`FUNCTION Trace a delivery route with commands
    Begin at row zero and column zero.
    For every direction in order:
        Move one square along the corresponding axis.
    Return the final row and column.`,python:`FUNCTION Trace a delivery route with commands
    Begin at row zero and column zero.
    For every direction in order:
        Move one square along the corresponding axis.
    Return the final row and column.`},walkthrough:`1. Start at [0, 0]. R takes the courier to [0, 1].
2. The first U reaches [-1, 1].
3. The second U reaches [-2, 1].
4. L reaches [-2, 0]. Return that position.`,pythonWalkthrough:`1. Start at [0, 0]. R takes the courier to [0, 1].
2. The first U reaches [-1, 1].
3. The second U reaches [-2, 1].
4. L reaches [-2, 0]. Return that position.`,explanation:"The accumulated position is sufficient state for every future command.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of movement commands"},example:`commands = "RUUL"
Output = [-2, 0]`}],o=[{args:["RUUL"],want:[-2,0]},{args:[""],want:[0,0]},{args:["DL"],want:[1,-1]}],r={descriptionMarkdown:n,solutions:e,cases:o};export{o as cases,r as default,n as descriptionMarkdown,e as solutions};
