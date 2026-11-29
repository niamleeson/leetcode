const t=`On the two-by-two grid with rows [1, 4] and [2, 1], compare the two routes using your line solver. Then fill the destination's two costs from its two neighbors.

Use a two-by-two nonnegative toll grid. Return the two destination costs in [unused pass, used pass] order.

**Examples**

\`\`\`text
grid = [[1, 4], [2, 1]]
Output = [4, 2]
\`\`\`

\`\`\`text
grid = [[4, 0], [8, 10]]
Output = [14, 4]
\`\`\``,e=[{title:"Turn the line into a square",intuition:"At the destination compare both neighbors. A path with a spent pass either arrives with it already spent and pays the final toll, or waives that toll.",approach:"Compute the unused and used costs at each possible middle cell, then combine both pairs at the shared destination.",hints:["For each predecessor, compare arriving with a pass against arriving after spending it."],code:`function solve(grid) {
    let a = grid[0][0];
    let b = grid[0][1];
    let c = grid[1][0];
    let d = grid[1][1];
    let rightUnused = a + b;
    let rightUsed = Math.min(a, b);
    let downUnused = a + c;
    let downUsed = Math.min(a, c);
    let unused = Math.min(rightUnused, downUnused) + d;
    let used = Math.min(rightUsed + d, downUsed + d, rightUnused, downUnused);
    return [unused, used];
}`,pythonCode:`def solve(grid):
    a = grid[0][0]
    b = grid[0][1]
    c = grid[1][0]
    d = grid[1][1]
    rightUnused = a + b
    rightUsed = min(a, b)
    downUnused = a + c
    downUsed = min(a, c)
    unused = min(rightUnused, downUnused) + d
    used = min(rightUsed + d, downUsed + d, rightUnused, downUnused)
    return [unused, used]`,englishPseudocode:{javascript:`FUNCTION find both destination costs on a two-by-two grid
    For each of the upper-right and lower-left neighbors:
        Find its cost after paying both tolls
        Find its cost after waiving either toll
    To keep the pass at the destination, pay its toll after the cheaper unused neighbor
    To spend the pass, compare paying after an earlier waiver with waiving at the destination
    Return the unused and used costs`,python:`FUNCTION find both destination costs on a two-by-two grid
    For each of the upper-right and lower-left neighbors:
        Find its cost after paying both tolls
        Find its cost after waiving either toll
    To keep the pass at the destination, pay its toll after the cheaper unused neighbor
    To spend the pass, compare paying after an earlier waiver with waiving at the destination
    Return the unused and used costs`},walkthrough:`1. Start toll 1 and upper-right toll 4 give [5,1].
2. Start toll 1 and lower-left toll 2 give [3,1].
3. At the destination toll 1, the unused total is min(5,3)+1=4.
4. With a spent pass compare 1+1, 1+1, 5 and 3. Return [4,2].`,pythonWalkthrough:`1. Start toll 1 and upper-right toll 4 give [5,1].
2. Start toll 1 and lower-left toll 2 give [3,1].
3. At the destination toll 1, the unused total is min(5,3)+1=4.
4. With a spent pass compare 1+1, 1+1, 5 and 3. Return [4,2].`,explanation:"The cheapest predecessor can differ between the two states. Compare like states across neighbors before choosing to keep or spend the pass.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`grid = [[1, 4], [2, 1]]
Output = [4, 2]`}],n=[{args:[[[1,4],[2,1]]],want:[4,2]},{args:[[[4,0],[8,10]]],want:[14,4]}],s={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,s as default,t as descriptionMarkdown,e as solutions};
