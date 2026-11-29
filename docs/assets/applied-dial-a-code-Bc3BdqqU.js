const t="A ten-slot dial starts at 0. Given a list of digits, visit them in the requested order. Each turn moves one slot, and direction may change between digits. Return the fewest turns. Pressing a digit adds no cost.\n\n**Examples**\n\n```text\ndigits = [9, 1]\nOutput = 3\n```\n\n```text\ndigits = [0, 0]\nOutput = 0\n```",e=[{title:"Count turns to enter a dial code",intuition:"After each digit the dial is at a known slot regardless of which path you used. Each move can take its own shorter arc.",approach:"Begin at zero with no turns. For each requested digit: Measure both circular routes from the current digit and charge the shorter one. Use the requested digit as the next starting position. Return the total turns.",hints:["Remember the new dial position between moves."],code:`function solve(digits) {
    let prev = 0;
    let turns = 0;
    for (const digit of digits) {
        const gap = Math.abs(digit - prev);
        turns += Math.min(gap, 10 - gap);
        prev = digit;
    }
    return turns;
}`,pythonCode:`def solve(digits):
    prev = 0
    turns = 0
    for digit in digits:
        gap = abs(digit - prev)
        turns += min(gap, 10 - gap)
        prev = digit
    return turns`,englishPseudocode:{javascript:`FUNCTION Count turns to enter a dial code with digits
    Begin at zero with no turns.
    For each requested digit:
        Measure both circular routes from the current digit and charge the shorter one.
        Use the requested digit as the next starting position.
    Return the total turns.`,python:`FUNCTION Count turns to enter a dial code with digits
    Begin at zero with no turns.
    For each requested digit:
        Measure both circular routes from the current digit and charge the shorter one.
        Use the requested digit as the next starting position.
    Return the total turns.`},walkthrough:`1. Move from 0 directly across the wrap to 9: one turn.
2. From 9 to 1, move through 0: two turns.
3. Return the total of 3 turns.`,pythonWalkthrough:`1. Move from 0 directly across the wrap to 9: one turn.
2. From 9 to 1, move through 0: two turns.
3. Return the total of 3 turns.`,explanation:"An independently shortest route for each required transition gives the shortest complete route.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of requested digits"},example:`digits = [9, 1]
Output = 3`}],n=[{args:[[9,1]],want:3},{args:[[0,0]],want:0},{args:[[]],want:0}],r={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,r as default,t as descriptionMarkdown,e as solutions};
