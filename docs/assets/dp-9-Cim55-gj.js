const e="Keep one-stair moves as the only legal move. Apply your one-stair answer to a two-stair climb. How many routes finish?\n\n**Examples**\n\n```text\nremaining = 2\nOutput = 1\n```\n\n```text\nremaining = 0\nOutput = 1\n```\n\n```text\nremaining = 3\nOutput = 1\n```",n=[{title:"Repeat the same move",intuition:"Each one-stair move has exactly one continuation to consider. With one legal choice at every landing the route count stays the same.",approach:"Keep reducing the distance by one until the empty continuation is reached.",hints:["What changes when you take the only legal move?"],code:`function solve(remaining) {
    if (remaining === 0) {
        return 1;
    }
    return solve(remaining - 1);
}`,pythonCode:`def solve(remaining):
    if remaining == 0:
        return 1
    return solve(remaining - 1)`,englishPseudocode:{javascript:`FUNCTION repeat the same move
    If already at the top, count the empty route
    Take the one legal step
    Return the number of routes from the new position`,python:`FUNCTION repeat the same move
    If already at the top, count the empty route
    Take the one legal step
    Return the number of routes from the new position`},walkthrough:`Start two stairs away and call with 1.
From 1 call with 0.
At 0 return 1.
The call for 1 returns 1, and the call for 2 returns 1.`,pythonWalkthrough:`Start two stairs away and call with 1.
From 1 call with 0.
At 0 return 1.
The call for 1 returns 1, and the call for 2 returns 1.`,explanation:"No intermediate landing splits into different routes, so the original caller receives the single success.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Initial number of stairs remaining."},example:`remaining = 2
Output = 1`}],t=[{args:[2],want:1},{args:[0],want:1},{args:[3],want:1}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
