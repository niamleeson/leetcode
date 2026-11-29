const e="The pipe network has four vertices, start S, intermediate A and B, and end T. room gives nonnegative remaining capacities on edges [S→A, A→T, S→B, B→T]. Among the routes through A and B, return the greater amount that can be pushed in one route. A blocked route carries zero.\n\n**Examples**\n\n```text\nroom = [4, 1, 2, 3]\nOutput = 2\n```\n\n```text\nroom = [1, 0, 0, 2]\nOutput = 0\n```",o=[{title:"Choose a route through positive pipe room",intuition:"The amount on one route is limited by its smallest remaining capacity.",hints:["Can a large first pipe compensate for an exhausted second pipe?"],approach:"Compute a bottleneck for each supplied route, then compare the two bottlenecks.",explanation:"A route with a zero-capacity pipe cannot accept any more flow.",code:`function solve(room) {
    const throughA = Math.min(room[0], room[1]);
    const throughB = Math.min(room[2], room[3]);
    return Math.max(throughA, throughB);
}`,pythonCode:`def solve(room):
    through_a = min(room[0], room[1])
    through_b = min(room[2], room[3])
    return max(through_a, through_b)`,englishPseudocode:{javascript:`FUNCTION choose a route through positive pipe room
    Find the limiting edge on the route through A
    Find the limiting edge on the route through B
    Return the larger of the two feasible pushes`,python:`FUNCTION choose a route through positive pipe room
    Find the limiting edge on the route through A
    Find the limiting edge on the route through B
    Return the larger of the two feasible pushes`},walkthrough:"For [4,1,2,3], the route through A can carry 1. The route through B can carry 2. The best single push is 2.",pythonWalkthrough:"For [4,1,2,3], the route through A can carry 1. The route through B can carry 2. The best single push is 2.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`room = [4, 1, 2, 3]
Output = 2`}],t=[{args:[[4,1,2,3]],want:2},{args:[[1,0,0,2]],want:0}],n={descriptionMarkdown:e,solutions:o,cases:t};export{t as cases,n as default,e as descriptionMarkdown,o as solutions};
