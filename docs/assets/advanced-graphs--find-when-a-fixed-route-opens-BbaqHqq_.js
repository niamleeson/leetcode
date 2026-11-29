const e="For a nonempty route, each cell’s elevation is the earliest time it can be entered. Return the earliest time by which the entire route can be crossed. Movement takes no time once cells are open.\n\n**Examples**\n\n```text\nheights = [2, 5, 3, 4]\nOutput = 5\n```\n\n```text\nheights = [7]\nOutput = 7\n```",t=[{title:"Find when a fixed route opens",intuition:"The highest cell sets the last opening time among all cells on the route, including the starting cell.",approach:"Keep the maximum elevation encountered along the supplied route.",hints:["Which cell prevents crossing the route one minute earlier?"],code:`function solve(heights) {
    let opens = heights[0];
    for (const height of heights) opens = Math.max(opens, height);
    return opens;
}`,pythonCode:`def solve(heights):
    return max(heights)`,englishPseudocode:{javascript:`FUNCTION find when a fixed route opens
    Begin with the starting cell’s opening time
    For each cell on the route:
        Keep the later of its opening time and the current requirement
    Return the time the whole route is available`,python:`FUNCTION find when a fixed route opens
    Begin with the starting cell’s opening time
    For each cell on the route:
        Keep the later of its opening time and the current requirement
    Return the time the whole route is available`},walkthrough:`Elevations [2,5,3,4].
The required time changes from 2 to 5, then stays at 5 through the final two cells.
Return 5.`,pythonWalkthrough:`Elevations [2,5,3,4].
The required time changes from 2 to 5, then stays at 5 through the final two cells.
Return 5.`,explanation:"Best-first search can compare routes by this opening time instead of their accumulated travel length.",timeComplexity:"O(L)",spaceComplexity:"O(1)",variables:{L:"number of cells along the route"},example:`heights = [2, 5, 3, 4]
Output = 5`}],n=[{args:[[2,5,3,4]],want:5},{args:[[7]],want:7}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
