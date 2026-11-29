const t=`On a two-by-two grid with rows [1, 4] and [2, 1], pay for every square you visit. List the two possible route costs.

Pass a two-by-two grid of nonnegative tolls. Return [right-first cost, down-first cost], including both endpoints.

**Examples**

\`\`\`text
grid = [[1, 4], [2, 1]]
Output = [6, 4]
\`\`\`

\`\`\`text
grid = [[2, 0], [3, 5]]
Output = [7, 10]
\`\`\``,e=[{title:"Compare two tolls",intuition:"Both routes pay for the same endpoints and exactly one different middle square. Report the right-first route before the down-first route.",approach:"Keep the endpoints fixed and evaluate the route through each of the two possible middle squares.",hints:["Which tolls do both possible routes share?"],code:`function solve(grid) {
    let start = grid[0][0];
    let end = grid[1][1];
    return [(start + grid[0][1]) + end, (start + grid[1][0]) + end];
}`,pythonCode:`def solve(grid):
    start = grid[0][0]
    end = grid[1][1]
    return [start + grid[0][1] + end, start + grid[1][0] + end]`,englishPseudocode:{javascript:`FUNCTION price both routes across a two-by-two grid
    Add the start, upper-right and end tolls for the right-first route
    Add the start, lower-left and end tolls for the down-first route
    Return both costs in that order`,python:`FUNCTION price both routes across a two-by-two grid
    Add the start, upper-right and end tolls for the right-first route
    Add the start, lower-left and end tolls for the down-first route
    Return both costs in that order`},walkthrough:`1. Both routes include the start toll 1 and the end toll 1.
2. Right first crosses toll 4, totaling 6.
3. Down first crosses toll 2, totaling 4.
4. Return [6, 4].`,pythonWalkthrough:`1. Both routes include the start toll 1 and the end toll 1.
2. Right first crosses toll 4, totaling 6.
3. Down first crosses toll 2, totaling 4.
4. Return [6, 4].`,explanation:"The returned pair follows the first move. The first number belongs to the route through the upper-right cell and the second to the lower-left route.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`grid = [[1, 4], [2, 1]]
Output = [6, 4]`}],o=[{args:[[[1,4],[2,1]]],want:[6,4]},{args:[[[2,0],[3,5]]],want:[7,10]}],r={descriptionMarkdown:t,solutions:e,cases:o};export{o as cases,r as default,t as descriptionMarkdown,e as solutions};
