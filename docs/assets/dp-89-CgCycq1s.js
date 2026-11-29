const n=`List the routes across a two-by-two grid using right and down moves. Both end at the same square.

down and right are nonnegative counts of moves still available. Return lists of move names, exploring down before right. The target exercise uses just one move of each kind.

**Examples**

\`\`\`text
down = 1
right = 1
Output = [["down", "right"], ["right", "down"]]
\`\`\`

\`\`\`text
down = 1
right = 0
Output = [["down"]]
\`\`\`

\`\`\`text
down = 0
right = 0
Output = [[]]
\`\`\``,e=[{title:"Add a second row",intuition:"Every route begins by using either one downward move or one rightward move. Once one direction runs out, the remaining moves are forced.",approach:"Use the numbers of unused moves as the state. Choose one legal first move, then prepend it to each continuation.",hints:["Group the routes by their first move."],code:`function solve(down, right) {
    if (down === 0) return [Array(right).fill("right")];
    if (right === 0) return [Array(down).fill("down")];
    const routes = [];
    for (const tail of solve(down - 1, right)) {
        routes.push(["down", ...tail]);
    }
    for (const tail of solve(down, right - 1)) {
        routes.push(["right", ...tail]);
    }
    return routes;
}`,pythonCode:`def solve(down, right):
    if down == 0:
        return [["right"] * right]
    if right == 0:
        return [["down"] * down]
    routes = []
    for tail in solve(down - 1, right):
        routes.append(["down"] + tail)
    for tail in solve(down, right - 1):
        routes.append(["right"] + tail)
    return routes`,englishPseudocode:{javascript:`FUNCTION list routes with a given number of down and right moves left
    If either direction is exhausted, return the single forced continuation
    For every route after one downward move, prepend down
    For every route after one rightward move, prepend right
    Return the combined routes`,python:`FUNCTION list routes with a given number of down and right moves left
    If either direction is exhausted, return the single forced continuation
    For every route after one downward move, prepend down
    For every route after one rightward move, prepend right
    Return the combined routes`},walkthrough:`1. Start with one down and one right available.
2. Take down first. Only right remains, yielding [down, right].
3. Take right first. Only down remains, yielding [right, down].
4. Return both routes.`,pythonWalkthrough:`1. Start with one down and one right available.
2. Take down first. Only right remains, yielding [down, right].
3. Take right first. Only down remains, yielding [right, down].
4. Return both routes.`,explanation:"Different first moves give disjoint route lists. When a direction runs out, writing out the remaining forced moves ends that branch.",timeComplexity:"O(P × L²)",spaceComplexity:"O(P × L + L)",variables:{P:"Number of completed routes.",L:"Number of moves per route."},example:`down = 1
right = 1
Output = [["down", "right"], ["right", "down"]]`}],t=[{args:[1,1],want:[["down","right"],["right","down"]]},{args:[1,0],want:[["down"]]},{args:[0,0],want:[[]]}],o={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,o as default,n as descriptionMarkdown,e as solutions};
