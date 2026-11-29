const e=`Use the completed cost table to trace one cheapest route backward. On the two-by-two toll grid, return down then right.

The input contains the completed minimum arrival costs, not the original tolls. Return forward moves from start to destination.

**Examples**

\`\`\`text
cost = [[1, 5], [3, 4]]
Output = ["down", "right"]
\`\`\`

\`\`\`text
cost = [[2, 3, 5]]
Output = ["right", "right"]
\`\`\`

\`\`\`text
cost = [[1]]
Output = []
\`\`\``,t=[{title:"Return one cheapest route",intuition:"Walking backward through a completed minimum-cost table reveals the predecessor that made the best path. Prefer the upper neighbor on a tie.",approach:"Start at the final cost and repeatedly find a cheapest predecessor. Reverse the move names once you reach the start.",hints:["Which neighbor could have supplied the cheaper arrival?"],code:`function solve(cost) {
    let r = cost.length - 1;
    let c = cost[0].length - 1;
    let moves = [];
    while (r > 0 || c > 0) {
        if (c === 0 || r > 0 && cost[r - 1][c] <= cost[r][c - 1]) {
            moves.push("down");
            r -= 1;
        } else {
            moves.push("right");
            c -= 1;
        }
    }
    moves.reverse();
    return moves;
}`,pythonCode:`def solve(cost):
    r = len(cost) - 1
    c = len(cost[0]) - 1
    moves = []
    while r > 0 or c > 0:
        if c == 0 or (r > 0 and cost[r-1][c] <= cost[r][c-1]):
            moves.append("down")
            r -= 1
        else:
            moves.append("right")
            c -= 1
    moves.reverse()
    return moves`,englishPseudocode:{javascript:`FUNCTION recover one route from the completed cost table
    Start at the destination
    Until the start is reached:
        Choose the cheaper existing predecessor, preferring above on ties
        Record its forward move and step backward to that predecessor
    Reverse the collected moves and return them`,python:`FUNCTION recover one route from the completed cost table
    Start at the destination
    Until the start is reached:
        Choose the cheaper existing predecessor, preferring above on ties
        Record its forward move and step backward to that predecessor
    Reverse the collected moves and return them`},walkthrough:`1. Use completed costs [[1,5],[3,4]]. At (1,1), the left predecessor costs 3 versus 5 above.
2. Move back to (1,0) and record right.
3. Only (0,0) can precede (1,0). Record down.
4. Reverse [right, down] and return [down, right].`,pythonWalkthrough:`1. Use completed costs [[1,5],[3,4]]. At (1,1), the left predecessor costs 3 versus 5 above.
2. Move back to (1,0) and record right.
3. Only (0,0) can precede (1,0). Record down.
4. Reverse [right, down] and return [down, right].`,explanation:"Stepping to the left while tracing backward corresponds to having moved right on the original route. The reverse at the end restores travel order.",timeComplexity:"O(R + C)",spaceComplexity:"O(R + C)",variables:{R:"Number of grid rows.",C:"Number of grid columns."},example:`cost = [[1, 5], [3, 4]]
Output = ["down", "right"]`}],n=[{args:[[[1,5],[3,4]]],want:["down","right"]},{args:[[[2,3,5]]],want:["right","right"]},{args:[[[1]]],want:[]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
