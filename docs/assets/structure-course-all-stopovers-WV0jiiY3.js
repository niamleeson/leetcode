const e="fares is a small square table of direct nonnegative fares, with fare zero from a station to itself and a finite direct fare between every pair. Return the cheapest fare between every pair when any station can be a transfer.\n\n**Examples**\n\n```text\nfares = [[0, 2, 8], [9, 0, 1], [9, 9, 0]]\nOutput = [[0, 2, 3], [9, 0, 1], [9, 9, 0]]\n```\n\n```text\nfares = [[0]]\nOutput = [[0]]\n```",t=[{title:"Test every permitted transfer station",intuition:"A new shortest path either avoids the newly allowed station or splits into two already solved shorter trips there.",hints:["Why does the loop over allowed transfer stations surround the two endpoint loops?"],approach:"Apply the same one-stop improvement to every pair, once for each possible transfer.",explanation:"After each round the table permits all processed transfer stations. Zero diagonal fares keep the current transfer row and column stable during the round.",code:`function solve(fares) {
    const best = fares.map(row => row.slice());
    for (let k = 0; k < best.length; k++) {
        for (let a = 0; a < best.length; a++) {
            for (let b = 0; b < best.length; b++) {
                best[a][b] = Math.min(best[a][b], best[a][k] + best[k][b]);
            }
        }
    }
    return best;
}`,pythonCode:`def solve(fares):
    best = [row[:] for row in fares]
    for k in range(len(best)):
        for a in range(len(best)):
            for b in range(len(best)):
                best[a][b] = min(best[a][b], best[a][k] + best[k][b])
    return best`,englishPseudocode:{javascript:`FUNCTION test every permitted transfer station
    Copy the direct fares
    For each station newly allowed as a transfer:
        For each starting station and destination:
            Compare their known fare with the route using this transfer
            Retain the cheaper fare
    Return the completed table`,python:`FUNCTION test every permitted transfer station
    Copy the direct fares
    For each station newly allowed as a transfer:
        For each starting station and destination:
            Compare their known fare with the route using this transfer
            Retain the cheaper fare
    Return the completed table`},walkthrough:"For [[0,2,8],[9,0,1],[9,9,0]], permitting station 0 improves nothing. Permitting 1 lowers 0→2 from 8 to 3. Permitting 2 improves nothing else. Return [[0,2,3],[9,0,1],[9,9,0]].",pythonWalkthrough:"For [[0,2,8],[9,0,1],[9,9,0]], permitting station 0 improves nothing. Permitting 1 lowers 0→2 from 8 to 3. Permitting 2 improves nothing else. Return [[0,2,3],[9,0,1],[9,9,0]].",timeComplexity:"O(V³)",spaceComplexity:"O(V²)",variables:{V:"number of stations"},example:`fares = [[0, 2, 8], [9, 0, 1], [9, 9, 0]]
Output = [[0, 2, 3], [9, 0, 1], [9, 9, 0]]`}],n=[{args:[[[0,2,8],[9,0,1],[9,9,0]]],want:[[0,2,3],[9,0,1],[9,9,0]]},{args:[[[0]]],want:[[0]]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
