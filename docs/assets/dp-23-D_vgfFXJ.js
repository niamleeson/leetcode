const e="Save [1, 1] as a finished route. Remove the last move from the working path and verify the saved route still contains both moves.\n\n**Examples**\n\n```text\npath = [1, 1]\nOutput = [[1, 1], [1]]\n```\n\n```text\npath = [2]\nOutput = [[2], []]\n```",t=[{title:"Save a copy of a route",intuition:"The working route will change when the search backs up. A separate copy preserves the moves present when a route finished. Return the saved and working routes in that order.",approach:"Save an independent copy before backing up the working path.",hints:["What happens to a second reference if you change the list it points to?"],code:`function solve(path) {
    const saved = path.slice();
    if (path.length > 0) {
        path.pop();
    }
    return [saved, path];
}`,pythonCode:`def solve(path):
    saved = path.copy()
    if len(path) > 0:
        path.pop()
    return [saved, path]`,englishPseudocode:{javascript:`FUNCTION save a copy of a route
    Copy the current moves into a finished route
    If the working route contains a move, undo its last move
    Return the saved route and the current working route`,python:`FUNCTION save a copy of a route
    Copy the current moves into a finished route
    If the working route contains a move, undo its last move
    Return the saved route and the current working route`},walkthrough:`Start with [1, 1].
Save a copy containing both ones.
Undo the last working move, leaving [1].
Return [[1, 1], [1]].`,pythonWalkthrough:`Start with [1, 1].
Save a copy containing both ones.
Undo the last working move, leaving [1].
Return [[1, 1], [1]].`,explanation:"The saved route describes the earlier completion even after the next search decision changes the working path.",timeComplexity:"O(L + 1)",spaceComplexity:"O(L + 1)",variables:{L:"Number of moves in the working path."},example:`path = [1, 1]
Output = [[1, 1], [1]]`}],n=[{args:[[1,1]],want:[[1,1],[1]]},{args:[[2]],want:[[2],[]]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
