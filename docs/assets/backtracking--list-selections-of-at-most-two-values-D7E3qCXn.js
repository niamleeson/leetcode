const t="Given distinct values, return all selections of at most two positions in increasing index order. Visit each selection before extending it, and try the earliest eligible next position first. Include the empty selection.\n\n**Examples**\n\n```text\nvalues = [1, 2]\nOutput = [[], [1], [1, 2], [2]]\n```\n\n```text\nvalues = []\nOutput = [[]]\n```\n\n```text\nvalues = [7, 8, 9]\nOutput = [[], [7], [7, 8], [7, 9], [8], [8, 9], [9]]\n```",e=[{title:"List selections of at most two values",intuition:"A call decides which later index to add next. A depth limit of two makes every branch short enough to trace.",approach:"At each visit, record the current selection and loop over later positions. Recursing after a choice and then removing it lets the next sibling begin with the original prefix.",hints:["After a child returns, which next position belongs to its parent’s loop?"],code:`function solve(values) {
    const selections = [];
    const path = [];
    function visit(start) {
        selections.push(path.slice());
        if (path.length === 2) {
            return;
        }
        for (let i = start; i < values.length; i++) {
            path.push(values[i]);
            visit(i + 1);
            path.pop();
        }
    }
    visit(0);
    return selections;
}`,pythonCode:`def solve(values):
    selections = []
    path = []
    def visit(start):
        selections.append(path.copy())
        if len(path) == 2:
            return
        for i in range(start, len(values)):
            path.append(values[i])
            visit(i + 1)
            path.pop()
    visit(0)
    return selections`,englishPseudocode:{javascript:`FUNCTION list selections of at most two values
    Begin with an empty path and result
    FUNCTION visit the remaining choices from a start position
        Save the current path as a selection
        If two choices have been taken, finish this visit
        For each eligible position from the start:
            Take its value and visit the positions after it
            Undo this choice before trying a sibling
    Visit from the first position and return the recorded selections`,python:`FUNCTION list selections of at most two values
    Begin with an empty path and result
    FUNCTION visit the remaining choices from a start position
        Save the current path as a selection
        If two choices have been taken, finish this visit
        For each eligible position from the start:
            Take its value and visit the positions after it
            Undo this choice before trying a sibling
    Visit from the first position and return the recorded selections`},walkthrough:`For values [1, 2], the initial visit records [].
Choose 1 and record [1]. From there choose 2, record [1, 2], and stop at two choices.
Undo 2 to return to [1]. There are no choices left there. Undo 1 to return to [].
The root now chooses 2 and records [2]. Undo 2 and finish.
Return [[], [1], [1, 2], [2]].`,pythonWalkthrough:`For values [1, 2], the initial visit records [].
Choose 1 and record [1]. From there choose 2, record [1, 2], and stop at two choices.
Undo 2 to return to [1]. There are no choices left there. Undo 1 to return to [].
The root now chooses 2 and records [2]. Undo 2 and finish.
Return [[], [1], [1, 2], [2]].`,explanation:"The increasing boundary prevents taking the same positions in a different order. Removing the depth limit gives an all-subsets traversal.",timeComplexity:"O(1 + N²)",spaceComplexity:"O(1 + N²)",variables:{N:"Number of input values. Space includes the returned selections."},example:`values = [1, 2]
Output = [[], [1], [1, 2], [2]]`}],n=[{args:[[1,2]],want:[[],[1],[1,2],[2]]},{args:[[]],want:[[]]},{args:[[7,8,9]],want:[[],[7],[7,8],[7,9],[8],[8,9],[9]]}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
