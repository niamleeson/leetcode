const e='A robot has followed a known sequence of successful U, R, D and L commands through undirected grid passages. Return a string that retraces those steps in reverse order and returns it to its starting cell. An empty route needs no moves.\n\n**Examples**\n\n```text\nroute = "URR"\nOutput = "LLD"\n```\n\n```text\nroute = ""\nOutput = ""\n```',t=[{title:"Retrace a hidden-grid probe",intuition:"The final edge used must be the first edge retraced.",approach:"Start with no return moves. Visit the original moves from last to first: Append the opposite of the move being undone. Return the commands in the order they were appended.",hints:["First choose the edge to undo, then choose its opposite direction."],code:`function solve(route) {
    const opposite = { U: "D", D: "U", R: "L", L: "R" };
    const back = [];
    for (let i = route.length - 1; i >= 0; i--) {
        back.push(opposite[route[i]]);
    }
    return back.join("");
}`,pythonCode:`def solve(route):
    opposite = {"U": "D", "D": "U", "R": "L", "L": "R"}
    back = []
    for move in reversed(route):
        back.append(opposite[move])
    return "".join(back)`,englishPseudocode:{javascript:`FUNCTION Retrace a hidden-grid probe with route
    Start with no return moves.
    Visit the original moves from last to first:
        Append the opposite of the move being undone.
    Return the commands in the order they were appended.`,python:`FUNCTION Retrace a hidden-grid probe with route
    Start with no return moves.
    Visit the original moves from last to first:
        Append the opposite of the move being undone.
    Return the commands in the order they were appended.`},walkthrough:`1. Undo the final R with L.
2. Undo the preceding R with L.
3. Undo the original U with D. Return "LLD".`,pythonWalkthrough:`1. Undo the final R with L.
2. Undo the preceding R with L.
3. Undo the original U with D. Return "LLD".`,explanation:"Hidden-grid exploration must return along known open edges so each new probe starts from the expected position.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of moves in the route"},example:`route = "URR"
Output = "LLD"`}],n=[{args:["URR"],want:"LLD"},{args:[""],want:""},{args:["DL"],want:"RU"}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
