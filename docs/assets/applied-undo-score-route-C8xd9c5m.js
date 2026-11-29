const e="Start at score 1. You may add one or double. Return the fewest moves to reach a positive integer target. Work backward so an odd target has one possible preceding move.\n\n**Examples**\n\n```text\ntarget = 7\nOutput = 4\n```\n\n```text\ntarget = 1\nOutput = 0\n```",t=[{title:"Count the moves back to the starting score",intuition:"At an even target, halving gives the shortest reverse route. Replacing that halving by two decrements and a halving cannot save moves: halving first and decrementing once reaches the same point sooner.",approach:"Begin with zero undone moves. While the target is above the start: If it is even, undo a double. Otherwise undo one increment. Count the undone move. Return the total.",hints:["For an odd target greater than one, the last forward move must add one."],code:`function solve(target) {
    let moves = 0;
    while (target > 1) {
        if (target % 2 === 0) target /= 2;
        else target--;
        moves++;
    }
    return moves;
}`,pythonCode:`def solve(target):
    moves = 0
    while target > 1:
        if target % 2 == 0:
            target //= 2
        else:
            target -= 1
        moves += 1
    return moves`,englishPseudocode:{javascript:`FUNCTION Count the moves back to the starting score with target
    Begin with zero undone moves.
    While the target is above the start:
        If it is even, undo a double.
        Otherwise undo one increment.
        Count the undone move.
    Return the total.`,python:`FUNCTION Count the moves back to the starting score with target
    Begin with zero undone moves.
    While the target is above the start:
        If it is even, undo a double.
        Otherwise undo one increment.
        Count the undone move.
    Return the total.`},walkthrough:`1. Undo 7 to 6, using one move.
2. Halve 6 to 3, using two.
3. Undo 3 to 2, using three.
4. Halve 2 to 1, using four. Return 4.`,pythonWalkthrough:`1. Undo 7 to 6, using one move.
2. Halve 6 to 3, using two.
3. Undo 3 to 2, using three.
4. Halve 2 to 1, using four. Return 4.`,explanation:"An odd reverse step produces an even number. The next step can at least halve it, so only logarithmically many rounds are required.",timeComplexity:"O(log N)",spaceComplexity:"O(1)",variables:{N:"target score"},example:`target = 7
Output = 4`}],n=[{args:[7],want:4},{args:[1],want:0},{args:[8],want:3}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
