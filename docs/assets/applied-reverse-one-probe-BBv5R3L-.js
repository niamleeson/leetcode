const e='A robot on an unknown grid moved in one cardinal direction. Give the opposite command that would retrace that successful move, assuming the grid has undirected passages. Directions are U, R, D, L.\n\n**Examples**\n\n```text\nmove = "U"\nOutput = "D"\n```\n\n```text\nmove = "R"\nOutput = "L"\n```',o=[{title:"Undo one move of a probing robot",intuition:"Probing a neighbor can be undone with the opposite move.",approach:"Return the direction along the same edge back to the previous cell.",hints:["Pair each vertical or horizontal direction with its reverse."],code:`function solve(move) {
    const back = { U: "D", D: "U", R: "L", L: "R" };
    return back[move];
}`,pythonCode:`def solve(move):
    back = {"U": "D", "D": "U", "R": "L", "L": "R"}
    return back[move]`,englishPseudocode:{javascript:`FUNCTION Undo one move of a probing robot with move
    Return the direction along the same edge back to the previous cell.`,python:`FUNCTION Undo one move of a probing robot with move
    Return the direction along the same edge back to the previous cell.`},walkthrough:`1. U moved to the cell one row above.
2. D follows that edge back to the previous row. Return "D".`,pythonWalkthrough:`1. U moved to the cell one row above.
2. D follows that edge back to the previous row. Return "D".`,explanation:"Returning to the previous cell restores the position from which the robot can try the next direction.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`move = "U"
Output = "D"`}],t=[{args:["U"],want:"D"},{args:["R"],want:"L"},{args:["D"],want:"U"},{args:["L"],want:"R"}],n={descriptionMarkdown:e,solutions:o,cases:t};export{t as cases,n as default,e as descriptionMarkdown,o as solutions};
