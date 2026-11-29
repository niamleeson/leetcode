const e="Each value in a nonempty list is the largest number of tiles you may advance from that position. Start at tile zero. Return whether the final tile is reachable.\n\n**Examples**\n\n```text\njumps = [2, 0, 1, 0]\nOutput = true\n```\n\n```text\njumps = [1, 0, 2]\nOutput = false\n```",t=[{title:"Can jumps reach the last tile?",intuition:"A tile can extend the reachable stretch only if you can stand on it first.",approach:"Start with only the first tile known to be reachable. Visit tiles from left to right. If a tile lies beyond the reachable stretch, the final tile is cut off. Otherwise include every tile this jump can reach. Return success once every tile is covered.",hints:["A tile can extend the reachable stretch only if you can stand on it first."],code:`function solve(jumps) {
    let edge = 0;
    for (let i = 0; i < jumps.length; i++) {
        if (i > edge) return false;
        edge = Math.max(edge, i + jumps[i]);
    }
    return true;
}`,pythonCode:`def solve(jumps):
    edge = 0
    for i, jump in enumerate(jumps):
        if i > edge:
            return False
        edge = max(edge, i + jump)
    return True`,englishPseudocode:{javascript:`FUNCTION Can jumps reach the last tile?
    Start with only the first tile known to be reachable.
    Visit tiles from left to right.
        If a tile lies beyond the reachable stretch, the final tile is cut off.
        Otherwise include every tile this jump can reach.
    Return success once every tile is covered.`,python:`FUNCTION Can jumps reach the last tile?
    Start with only the first tile known to be reachable.
    Visit tiles from left to right.
        If a tile lies beyond the reachable stretch, the final tile is cut off.
        Otherwise include every tile this jump can reach.
    Return success once every tile is covered.`},walkthrough:`1. From tile 0, reach through tile 2.
2. Tile 1 adds no distance. Tile 2 can reach tile 3.
3. Tile 3 lies inside the stretch. Return true.`,pythonWalkthrough:`1. From tile 0, reach through tile 2.
2. Tile 1 adds no distance. Tile 2 can reach tile 3.
3. Tile 3 lies inside the stretch. Return true.`,explanation:"All shorter jumps are permitted, so reachable positions form a continuous prefix. The first gap can never be crossed by later tiles.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of tiles"},example:`jumps = [2, 0, 1, 0]
Output = true`}],n=[{args:[[2,0,1,0]],want:!0},{args:[[1,0,2]],want:!1},{args:[[0]],want:!0},{args:[[0,3,0]],want:!1}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
